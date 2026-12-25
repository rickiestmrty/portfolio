<script setup>
import { useId } from 'vue'

// The slate wall from my photo, redrawn as a repeating pattern: narrow upright tiles with uneven joints.
// Decoration only. Fills its nearest positioned parent.
const id = useId()

const HEIGHT = 420
const COLUMNS = [
  { width: 46, joints: [90, 300] },
  { width: 58, joints: [210] },
  { width: 40, joints: [40, 260] },
  { width: 64, joints: [150, 350] },
  { width: 50, joints: [240] },
  { width: 44, joints: [110, 320] },
  { width: 60, joints: [20, 190] },
]
// How light each tile is. Hard-coded so the wall is the same on the server and in the browser.
const SHADES = [0.05, 0, 0.03, 0.07, 0.01, 0.04, 0, 0.06, 0.02, 0.05, 0.01, 0.03]

let x = 0
const tiles = []
for (const { width, joints } of COLUMNS) {
  joints.forEach((y, i) => {
    const next = joints[i + 1] ?? joints[0] + HEIGHT
    const tile = { x, y, width, height: next - y, shade: SHADES[tiles.length % SHADES.length] }
    tiles.push(tile)
    // The last tile runs past the bottom edge, so draw it again from the top to keep the repeat seamless.
    if (next > HEIGHT) tiles.push({ ...tile, y: y - HEIGHT })
  })
  x += width
}
const WIDTH = x
</script>

<template>
  <svg class="wall" aria-hidden="true">
    <defs>
      <pattern :id="id" :width="WIDTH" :height="HEIGHT" patternUnits="userSpaceOnUse" patternTransform="rotate(3)">
        <g v-for="(t, i) in tiles" :key="i">
          <rect class="tile" :x="t.x" :y="t.y" :width="t.width" :height="t.height" :fill-opacity="t.shade" />
          <path class="joint" :d="`M${t.x} ${t.y + t.height}V${t.y}H${t.x + t.width}`" />
        </g>
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${id})`" />
  </svg>
</template>

<style scoped>
.wall {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
.tile {
  fill: var(--on-brand);
}
.joint {
  fill: none;
  stroke: var(--accent-deep);
  stroke-width: 1.5;
}
</style>
