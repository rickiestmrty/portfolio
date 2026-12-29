<script setup>
import { onMounted, ref } from 'vue'
import { profile } from '@/data/profile'

// Darkens one random digit of the hero portrait at a time, then moves on to another.
// The spark is a window onto one digit of the dark digit sheet, laid over the same digit in the portrait.
const { src, cols, rows } = profile.cutout.twinkle

const spark = ref(null)
let cells = []

// Lists the cells that hold a digit: shrink the sheet to one pixel per cell and keep the ones that are not empty.
async function findCells() {
  const sheet = new Image()
  // Not decode(): it can stall while the tab is in the background.
  await new Promise((resolve, reject) => {
    sheet.onload = resolve
    sheet.onerror = reject
    sheet.src = src
  })
  const canvas = document.createElement('canvas')
  canvas.width = cols
  canvas.height = rows
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(sheet, 0, 0, cols, rows)
  const { data } = ctx.getImageData(0, 0, cols, rows)
  return Array.from({ length: cols * rows }, (_, i) => i).filter((i) => data[i * 4 + 3] > 60)
}

function randomCell() {
  const cell = cells[Math.floor(Math.random() * cells.length)]
  const x = cell % cols
  const y = Math.floor(cell / cols)
  return {
    left: `${(x / cols) * 100}%`,
    top: `${(y / rows) * 100}%`,
    backgroundPosition: `${(x / (cols - 1)) * 100}% ${(y / (rows - 1)) * 100}%`,
  }
}

// A random digit would not match the prerendered HTML, so the spark is added after mount.
onMounted(async () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  try {
    cells = await findCells()
  } catch {
    return // No sheet, no twinkle. The portrait itself is not affected.
  }
  if (!cells.length) return
  move()
})

// The digit is back to normal at the end of each round, so the spark can move without being seen.
function move() {
  spark.value = randomCell()
}
</script>

<template>
  <div
    class="twinkle"
    aria-hidden="true"
    :style="{ '--sheet': `url(${src})`, '--cols': cols, '--rows': rows }"
  >
    <span v-if="spark" :style="spark" @animationiteration="move" />
  </div>
</template>

<style scoped>
.twinkle {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
span {
  position: absolute;
  width: calc(100% / var(--cols));
  height: calc(100% / var(--rows));
  background-image: var(--sheet);
  background-size: calc(100% * var(--cols)) calc(100% * var(--rows));
  opacity: 0;
  animation: twinkle 5.5s ease-in-out infinite;
}
/* Shows for the first 2 of the 5.5 seconds, then rests until the next digit. */
@keyframes twinkle {
  0%,
  36%,
  100% {
    opacity: 0;
  }
  13%,
  20% {
    opacity: 1;
  }
}
.intro-playing span {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .twinkle {
    display: none;
  }
}
</style>
