<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { profile } from '@/data/profile'

// 1s and 0s fall on black, a few at first, then more and more. Every one lands in its own cell of the hero portrait,
// from the chest up. None fall past it. When the portrait is complete, the black fades and leaves it standing in the real page.
// Where the portrait sits too low to be seen whole (phones), the page is scrolled to it first and scrolls back up after.
// The portrait is drawn exactly over the hero's own image: the element marked data-intro-target.
const emit = defineEmits(['done'])

const { cols, rows } = profile.cutout.twinkle
// Spawn + longest fall + hold + reveal stays under 2 seconds, so the headline is never far away.
const SPAWN_TIME = 0.8 // seconds in which all digits start to fall
const SPAWN_CURVE = 2.8 // higher = fewer digits at the start and more at the end
const HOLD = 0.1 // seconds the finished portrait stands on black
const HOLD_SCROLLED = 0.1 // the same, when the page was scrolled to show the portrait
const SCROLL_BACK = 0.4 // seconds the page takes to scroll back to the top, while the black fades
const REVEAL = 0.4 // seconds the black takes to fade
const SKIP = 0.3
const IMAGE_TIMEOUT = 1500

const canvas = ref(null)
const phase = ref('rain') // rain → reveal, or → skipped

let ctx
let image
let scroller // <main>, which scrolls instead of the window
let scrolledTo = 0 // how far the page was scrolled to show the portrait
let scrollStart = 0
let glyphs
let cells = []
let landedAt = 0 // when the last digit is in place
let view = {}
let whole // the portrait at its size on screen
let built // the part of it that has landed
let time = 0
let last = 0
let frame = 0
let doneTimer = 0

const newCanvas = (width, height) => Object.assign(document.createElement('canvas'), { width, height })
const between = (min, max) => min + Math.random() * (max - min)

function loaded(img) {
  if (img.complete && img.naturalWidth) return Promise.resolve()
  return new Promise((resolve, reject) => {
    img.addEventListener('load', resolve, { once: true })
    img.addEventListener('error', reject, { once: true })
    setTimeout(reject, IMAGE_TIMEOUT)
  })
}

function drawGlyphs() {
  return ['0', '1'].map((digit) => {
    const c = newCanvas(40, 48)
    const g = c.getContext('2d')
    g.font = '700 48px ui-monospace, Menlo, monospace'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillStyle = getComputedStyle(canvas.value).color
    g.fillText(digit, 20, 26)
    return c
  })
}

// One falling digit for every cell the portrait covers.
function makeDigits() {
  const small = newCanvas(cols, rows)
  const g = small.getContext('2d')
  g.imageSmoothingQuality = 'high'
  g.drawImage(image, 0, 0, cols, rows)
  const { data } = g.getImageData(0, 0, cols, rows)

  cells = Array.from({ length: cols * rows }, (_, i) => i)
    .filter((i) => data[i * 4 + 3] > 8)
    .map((i) => ({ col: i % cols, row: Math.floor(i / cols) }))
    // Bottom rows first. The random part keeps the growing edge loose.
    .map((c) => ({ ...c, order: (1 - c.row / rows) * 0.7 + Math.random() * 0.3 }))
    .sort((a, b) => a.order - b.order)
    .map((c, i, all) => ({
      ...c,
      glyph: Math.random() < 0.5 ? 0 : 1,
      from: Math.random(),
      size: between(11, 19),
      alpha: between(0.35, 1),
      start: SPAWN_TIME * (i / all.length) ** (1 / SPAWN_CURVE),
      fall: between(0.35, 0.6),
      landed: false,
    }))
  landedAt = Math.max(...cells.map((c) => c.start + c.fall))
}

// Centers the portrait on screen if part of it is below the fold.
function showPortrait() {
  const box = image.getBoundingClientRect()
  const area = scroller.getBoundingClientRect()
  const top = box.top + scroller.scrollTop // where it is when the page is at the top
  const hidden = top + box.height > area.bottom
  scroller.scrollTop = hidden ? Math.max(0, top - area.top - (area.height - box.height) / 2) : 0
  scrolledTo = scroller.scrollTop
}

function scrollBack(now) {
  if (!scrolledTo) return
  scrollStart ||= now
  const p = Math.min(1, (now - scrollStart) / 1000 / SCROLL_BACK)
  scroller.scrollTop = scrolledTo * (1 - p * p * (3 - 2 * p))
  if (p === 1) scrolledTo = 0
}
// The visitor scrolls: leave the page to them.
const stopScroll = () => {
  if (phase.value === 'reveal') scrolledTo = 0
}

// Runs every frame: the hero can still move when the window changes size or the web font arrives.
function measure() {
  const box = image.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const next = {
    dpr,
    width: Math.round(window.innerWidth * dpr),
    height: Math.round(window.innerHeight * dpr),
    left: Math.round(box.left * dpr),
    top: Math.round(box.top * dpr),
    w: Math.round(box.width * dpr),
    h: Math.round(box.height * dpr),
  }
  if (next.width !== view.width || next.height !== view.height) {
    canvas.value.width = next.width
    canvas.value.height = next.height
  }
  const resized = next.w !== view.w || next.h !== view.h
  view = next
  if (!resized || !view.w) return
  whole = newCanvas(view.w, view.h)
  const g = whole.getContext('2d')
  g.imageSmoothingQuality = 'high'
  g.drawImage(image, 0, 0, view.w, view.h)
  built = newCanvas(view.w, view.h)
  cells.forEach((c) => c.landed && land(c))
}

// Whole pixels only, or thin lines would show between the cells.
function land(c) {
  c.landed = true
  const x = Math.round((c.col / cols) * view.w)
  const y = Math.round((c.row / rows) * view.h)
  const w = Math.round(((c.col + 1) / cols) * view.w) - x
  const h = Math.round(((c.row + 1) / rows) * view.h) - y
  built.getContext('2d').drawImage(whole, x, y, w, h, x, y, w, h)
}

function drawDigit(d, x, y, size, alpha) {
  ctx.globalAlpha = alpha
  const w = (size * 40) / 48
  ctx.drawImage(glyphs[d.glyph], x - w / 2, y - size / 2, w, size)
}

function draw() {
  const { dpr, width, height, left, top, w, h } = view
  ctx.clearRect(0, 0, width, height)
  ctx.globalAlpha = 1

  if (time >= landedAt) {
    // The page can be scrolled while the black fades, so keep the portrait below the header.
    const clipTop = phase.value === 'rain' ? 0 : scroller.getBoundingClientRect().top * dpr
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, clipTop, width, height)
    ctx.clip()
    ctx.drawImage(whole, left, top)
    ctx.restore()
  } else {
    ctx.drawImage(built, left, top)
  }

  const cellH = h / rows
  for (const c of cells) {
    if (c.landed || time < c.start) continue
    const p = (time - c.start) / c.fall
    if (p >= 1) {
      land(c)
      continue
    }
    // Falls straight down first, then bends towards its cell and shrinks to fit it.
    const bend = p * p * p * (p * (6 * p - 15) + 10)
    const shrink = Math.max(0, (p - 0.5) / 0.5) ** 2
    const x0 = c.from * width
    const x1 = left + ((c.col + 0.5) / cols) * w
    const y1 = top + (c.row + 0.5) * cellH
    const size = c.size * dpr * (1 - shrink) + cellH * shrink
    drawDigit(c, x0 + (x1 - x0) * bend, -20 * dpr + (y1 + 20 * dpr) * p, size, c.alpha + (1 - c.alpha) * shrink)
  }
}

function tick(now) {
  // Capped, so the fall picks up where it left off after the tab was in the background.
  time += Math.min(0.1, (now - (last || now)) / 1000)
  last = now
  if (phase.value === 'rain') showPortrait()
  else if (phase.value === 'reveal') scrollBack(now)
  measure()
  if (view.w) draw()
  if (phase.value === 'rain' && time >= landedAt + (scrolledTo ? HOLD_SCROLLED : HOLD)) leave('reveal', REVEAL)
  frame = requestAnimationFrame(tick)
}

function leave(how, seconds) {
  if (phase.value === 'skipped' || phase.value === how) return
  phase.value = how
  clearTimeout(doneTimer)
  doneTimer = setTimeout(() => emit('done'), seconds * 1000)
}
const skip = () => {
  toTop()
  leave('skipped', SKIP)
}
function toTop() {
  if (scrolledTo) scroller.scrollTop = 0
  scrolledTo = 0
}

const onKey = (e) => {
  if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip()
}

onMounted(async () => {
  document.addEventListener('keydown', onKey)
  document.addEventListener('wheel', stopScroll, { passive: true })
  document.addEventListener('touchstart', stopScroll, { passive: true })
  image = document.querySelector('[data-intro-target]')
  scroller = image?.closest('main')
  try {
    await loaded(image)
    if (!canvas.value) return // Skipped while the image was loading.
    ctx = canvas.value.getContext('2d')
    glyphs = drawGlyphs()
    makeDigits()
    frame = requestAnimationFrame(tick)
  } catch {
    skip() // No portrait to build, so go straight to the page.
  }
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  clearTimeout(doneTimer)
  document.removeEventListener('keydown', onKey)
  document.removeEventListener('wheel', stopScroll)
  document.removeEventListener('touchstart', stopScroll)
  toTop() // In case slow frames kept the scroll from finishing.
})
</script>

<template>
  <div
    class="intro"
    :class="phase"
    :style="{ '--reveal': `${REVEAL}s`, '--skip': `${SKIP}s` }"
    role="status"
    aria-label="Loading portfolio"
  >
    <div class="black" />
    <canvas ref="canvas" aria-hidden="true" />
    <button type="button" class="skip" @click="skip">Skip</button>
  </div>
</template>

<style scoped>
.intro {
  position: fixed;
  inset: 0;
  z-index: 100;
  color: var(--on-brand);
}
.black,
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.black {
  background: var(--intro-bg);
}
/* Only the black fades. The drawn portrait stays until the end, on top of the same portrait in the page. */
.reveal {
  pointer-events: none;
}
.reveal .black {
  opacity: 0;
  transition: opacity var(--reveal) ease-in-out;
}
.skipped {
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--skip) ease;
}
.skip {
  position: absolute;
  right: 20px;
  bottom: 20px;
  min-height: 40px;
  padding: 0 16px;
  border: 1px solid var(--on-brand-line);
  border-radius: var(--radius-sm);
  background: var(--intro-bg);
  color: var(--on-brand-muted);
  font-size: 14px;
  cursor: pointer;
  transition: opacity 0.3s ease;
}
.skip:hover {
  color: var(--on-brand);
  border-color: var(--on-brand-muted);
}
.skip:focus-visible {
  outline-color: var(--on-brand);
}
.reveal .skip {
  opacity: 0;
}
</style>
