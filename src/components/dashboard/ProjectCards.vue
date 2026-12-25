<script setup>
import AdsPreview from './previews/AdsPreview.vue'
import MetricsPreview from './previews/MetricsPreview.vue'
import OddsPreview from './previews/OddsPreview.vue'
import OrderPreview from './previews/OrderPreview.vue'
import { engagementLabel, projects } from '@/data/projects'
import { formatRange } from '@/utils/dates'

const MAX_STACK = 4

// A small working piece of each product. A project without one still gets a card.
const previews = {
  'at-capacity': AdsPreview,
  myconsumables: OrderPreview,
  'go-overbooked': MetricsPreview,
  evstream: OddsPreview,
}
const stackLine = (p) => p.stack.slice(0, MAX_STACK).join(', ')
</script>

<template>
  <section class="section" aria-labelledby="work-title">
    <header>
      <h2 id="work-title">Four products. Try a piece of each.</h2>
      <p>These are small working samples with made-up data. Each case study has the full demo.</p>
    </header>
    <div class="cards">
      <article v-for="p in projects" :key="p.slug" class="card">
        <div
          v-if="previews[p.slug]"
          class="stage"
          :class="{ dark: p.slug === 'evstream' }"
          :style="{ '--brand': `var(${p.color})` }"
        >
          <component :is="previews[p.slug]" v-bind="p.metrics ? { metrics: p.metrics } : {}" />
        </div>
        <div class="body">
          <div class="title">
            <img class="logo" :src="p.logo" alt="" />
            <h3>
              <RouterLink :to="`/projects/${p.slug}`">{{ p.name }}</RouterLink>
            </h3>
          </div>
          <p class="tagline">{{ p.tagline }}</p>
          <p class="meta">
            <span>{{ p.role }}<template v-if="engagementLabel(p)">, {{ engagementLabel(p).toLowerCase() }}</template></span>
            <span v-if="p.start">{{ formatRange(p.start, p.end, p.since) }}</span>
          </p>
          <p v-if="p.stack.length" class="meta">{{ stackLine(p) }}</p>
          <span class="open" aria-hidden="true">
            Read the case study
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </span>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  gap: 32px;
}
h2 {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
header p {
  margin: 8px 0 0;
  max-width: 60ch;
  font-size: 16px;
  line-height: 1.55;
  text-wrap: pretty;
  color: var(--text-muted);
}
.cards {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 20px;
}
/* Wide and narrow swap sides on each row. */
.card {
  grid-column: span 5;
  position: relative;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.card:nth-child(4n + 1),
.card:nth-child(4n) {
  grid-column: span 7;
}
.card:hover {
  border-color: var(--border-dashed);
  box-shadow: 0 16px 32px -20px rgba(24, 24, 27, 0.28);
}
.stage {
  /* Above the card-wide link, so the sample can be used without leaving the page. */
  position: relative;
  z-index: 1;
  min-height: 172px;
  padding: 28px 24px;
  background: color-mix(in srgb, var(--brand) 9%, var(--surface));
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.stage.dark {
  background: var(--ev-bg);
}
.body {
  flex: 1;
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.title {
  display: flex;
  align-items: center;
  gap: 10px;
}
.logo {
  width: 28px;
  height: 28px;
  object-fit: contain;
}
h3 {
  margin: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
h3 a::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 16px;
}
h3 a:focus-visible {
  outline: none;
}
h3 a:focus-visible::after {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.tagline {
  margin: 0 0 4px;
  max-width: 56ch;
  font-size: 15px;
  line-height: 1.55;
  text-wrap: pretty;
}
.meta {
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2px 16px;
  font-size: 13px;
  line-height: 1.5;
  color: var(--text-muted);
}
.open {
  margin-top: auto;
  padding-top: 10px;
  font-size: 14px;
  font-weight: 500;
  color: var(--accent);
  display: flex;
  align-items: center;
  gap: 6px;
}
.open svg {
  transition: transform 0.2s;
}
.card:hover .open svg {
  transform: translateX(4px);
}
@media (max-width: 1100px) {
  .card,
  .card:nth-child(4n + 1),
  .card:nth-child(4n) {
    grid-column: span 6;
  }
}
@media (max-width: 960px) {
  .card,
  .card:nth-child(4n + 1),
  .card:nth-child(4n) {
    grid-column: 1 / -1;
  }
  h2 {
    font-size: 28px;
  }
}
@media (max-width: 768px) {
  .stage {
    min-height: 0;
    padding: 24px 18px;
  }
  .body {
    padding: 18px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .open svg {
    transition: none;
  }
}
</style>
