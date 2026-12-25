<script setup>
// Top of every project page: logo, name, what it is, and my part in it.
// It is a full-width band. The page sets --band (background) and may set --band-text and --logo-tile.
// Role, dates and industry come from projects.js. Tints come from currentColor, like ProjectDemo.
// Slots: default (links and extra text under the lead) and "stats" (a row across the bottom).
import { computed } from 'vue'
import { engagementLabel } from '@/data/projects'
import { formatRange } from '@/utils/dates'

const props = defineProps({
  project: { type: Object, required: true },
  lead: { type: String, required: true },
})

const facts = computed(() =>
  [
    { label: 'My role', value: props.project.role },
    { label: 'Work type', value: engagementLabel(props.project) },
    { label: 'When', value: props.project.start && formatRange(props.project.start, props.project.end, props.project.since) },
    { label: 'Industry', value: props.project.industry },
  ].filter((f) => f.value),
)
</script>

<template>
  <header class="band">
    <div class="grid">
      <div class="intro">
        <div class="name">
          <span class="tile"><img :src="project.logo" alt="" /></span>
          <h1>{{ project.name }}</h1>
        </div>
        <p class="lead">{{ lead }}</p>
        <slot />
      </div>
      <dl class="facts">
        <div v-for="f in facts" :key="f.label">
          <dt>{{ f.label }}</dt>
          <dd>{{ f.value }}</dd>
        </div>
      </dl>
    </div>
    <slot name="stats" />
  </header>
</template>

<style scoped>
.band {
  /* The header reacts to its own width, because the sidebar takes part of the window. */
  container: project-header / inline-size;
  margin: calc(-1 * var(--main-pad-y)) 0 8px;
  padding-top: 48px;
  background: var(--band);
  color: var(--band-text, inherit);
  /* Carries the background to both edges of the main area while the content stays centered. */
  box-shadow: 0 0 0 100vmax var(--band);
  clip-path: inset(0 -100vmax);
}
.band :deep(:focus-visible) {
  outline-color: currentColor;
}
.grid {
  padding-bottom: 48px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 300px;
  gap: 32px 72px;
  align-items: start;
}
.name {
  display: flex;
  align-items: center;
  gap: 18px;
}
.tile {
  width: 64px;
  height: 64px;
  flex: none;
  border-radius: var(--radius-lg);
  background: var(--logo-tile, var(--surface));
  display: grid;
  place-items: center;
}
.tile img {
  width: 42px;
  height: 42px;
  object-fit: contain;
}
h1 {
  margin: 0;
  font-size: 56px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.045em;
}
.lead {
  max-width: 56ch;
  margin: 24px 0 0;
  font-size: 19px;
  line-height: 1.5;
  text-wrap: pretty;
}
.facts {
  margin: 0;
}
.facts div {
  padding: 11px 0;
  border-top: 1px solid color-mix(in srgb, currentColor 24%, transparent);
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr);
  gap: 12px;
  font-size: 14px;
  line-height: 1.45;
}
.facts div:last-child {
  border-bottom: 1px solid color-mix(in srgb, currentColor 24%, transparent);
}
dd {
  margin: 0;
  font-weight: 600;
}
@container project-header (max-width: 860px) {
  .grid {
    grid-template-columns: minmax(0, 1fr);
    padding-bottom: 36px;
  }
  .facts {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 24px;
  }
  .facts div,
  .facts div:last-child {
    border-bottom: 0;
    grid-template-columns: minmax(0, 1fr);
    align-content: start;
    gap: 0;
  }
}
@container project-header (max-width: 560px) {
  .name {
    gap: 12px;
  }
  .tile {
    width: 48px;
    height: 48px;
  }
  .tile img {
    width: 32px;
    height: 32px;
  }
  h1 {
    font-size: clamp(30px, 10.5cqi, 44px);
  }
  .lead {
    margin-top: 18px;
    font-size: 17px;
  }
}
@media (max-width: 768px) {
  .band {
    padding-top: 32px;
  }
}
</style>
