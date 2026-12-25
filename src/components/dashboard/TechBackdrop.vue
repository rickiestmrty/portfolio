<script setup>
import { useId } from 'vue'
import { techLogos } from '@/data/techLogos'

// Logos of the tech I use, as a barely visible repeating pattern. Decoration only. Fills its nearest positioned parent.
const id = useId()

const CELL = { width: 190, height: 124 }
const SCALE = 1.75 // The logos are drawn on a 24 x 24 grid.

// Every other row is moved half a cell, so the logos do not line up in columns.
const logos = techLogos.flatMap((row, r) =>
  row.map((logo, c) => ({ ...logo, x: c * CELL.width + (r % 2 ? CELL.width / 2 : 0) + 20, y: r * CELL.height + 24 })),
)
const width = techLogos[0].length * CELL.width
const height = techLogos.length * CELL.height
</script>

<template>
  <svg class="tech" aria-hidden="true">
    <defs>
      <pattern :id="id" :width="width" :height="height" patternUnits="userSpaceOnUse">
        <path v-for="l in logos" :key="l.name" :d="l.path" :transform="`translate(${l.x} ${l.y}) scale(${SCALE})`" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" :fill="`url(#${id})`" />
  </svg>
</template>

<style scoped>
.tech {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  /* Fainter still under the text on the left, so nothing smudges the words. */
  mask-image: linear-gradient(to right, rgb(0 0 0 / 0.35) 45%, #000 75%);
}
path {
  fill: var(--on-brand);
  /* Meant to be missed at first glance. Raise it a little to make the logos easier to see. */
  fill-opacity: 0.05;
}
/* On phones the text takes the full width. Only the space around the photo is free. */
@container landing (max-width: 720px) {
  .tech {
    mask-image: linear-gradient(transparent 50%, #000 62%);
  }
}
</style>
