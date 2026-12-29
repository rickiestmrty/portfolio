<script setup>
import IndustryIcon from './IndustryIcon.vue'
import AdsPreview from './previews/AdsPreview.vue'
import OddsPreview from './previews/OddsPreview.vue'
import OrderPreview from './previews/OrderPreview.vue'
import { industries } from '@/data/dashboard'
import { engagementLabel, findProject } from '@/data/projects'
import { formatRange } from '@/utils/dates'

// Working samples for projects without a screenshot. They reuse each project's demo data.
const previews = {
  'at-capacity': AdsPreview,
  myconsumables: OrderPreview,
  evstream: OddsPreview,
}

const rows = industries.map((row) => ({ ...row, project: findProject(row.slug) }))

// "Founder" is already in the role, so only the other kinds of work are spelled out.
const roleOf = (p) =>
  p.engagement === 'founder' || !engagementLabel(p) ? p.role : `${p.role}, ${engagementLabel(p).toLowerCase()}`
</script>

<template>
  <section aria-labelledby="industries-title">
    <header>
      <h2 id="industries-title">Industries I’ve worked with.</h2>
      <p>Different industries. Real business problems. Software built around how businesses actually operate.</p>
    </header>

    <ul class="rows">
      <li v-for="{ project: p, ...row } in rows" :key="row.slug" class="row" :class="{ flagship: row.flagship }">
        <h3><IndustryIcon :name="row.icon" class="icon" />{{ p.industry }}</h3>

        <div class="body">
          <p class="problem">{{ row.problem }}</p>
          <dl>
            <div>
              <dt>Project</dt>
              <dd class="name"><img :src="p.logo" alt="" />{{ p.name }}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>
                {{ roleOf(p) }}<br />
                <span class="dates">{{ formatRange(p.start, p.end, p.since) }}</span>
              </dd>
            </div>
            <div>
              <dt>What I did</dt>
              <dd>{{ row.work }}</dd>
            </div>
            <div v-if="p.metrics">
              <dt>So far</dt>
              <dd>{{ p.metrics.items.map((m) => `${m.value} ${m.label}`).join(', ') }}</dd>
            </div>
          </dl>
          <div class="links">
            <RouterLink :to="`/projects/${row.slug}`" class="more" :data-cta="`project-${row.slug}`" data-place="industries">
              Explore {{ p.name }}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
            </RouterLink>
            <a v-if="row.link" :href="row.link.href" target="_blank" rel="noopener noreferrer" class="more" :data-cta="`live-${row.slug}`" data-place="industries">
              {{ row.link.label }}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
            </a>
          </div>
        </div>

        <figure>
          <img v-if="row.image" class="shot" :src="row.image.src" :width="row.image.width" :height="row.image.height" :alt="row.image.alt" loading="lazy" />
          <div v-else class="sample" :class="{ dark: row.slug === 'evstream' }" :style="{ '--brand': `var(${p.color})` }">
            <component :is="previews[row.slug]" />
          </div>
          <figcaption>{{ row.image?.caption ?? 'Try it. A small sample with made-up data' }}</figcaption>
        </figure>
      </li>
    </ul>
  </section>
</template>

<style scoped>
header {
  margin-bottom: 56px;
}
h2 {
  margin: 0;
  font-size: 44px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
header p {
  max-width: 52ch;
  margin: 14px 0 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--text-muted);
  text-wrap: pretty;
}
.rows {
  margin: 0;
  padding: 0;
  list-style: none;
}
.row {
  padding: 48px 0;
  border-top: 1px solid var(--border-dashed);
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr) minmax(0, 8fr);
  gap: 24px 40px;
  align-items: start;
}
.row:last-child {
  padding-bottom: 0;
}
h3 {
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  display: flex;
  align-items: flex-start;
  gap: 0.4em;
}
/* As tall as one line of the title, so it stays on the first line when the name wraps. */
.icon {
  flex: none;
  width: 1.15em;
  height: 1.15em;
  color: var(--accent);
}
/* The flagship gives its picture the wide side and stacks the text beside it. */
.flagship {
  grid-template: 'name shot' auto 'body shot' 1fr / minmax(0, 5fr) minmax(0, 7fr);
}
.flagship h3 {
  grid-area: name;
  font-size: 40px;
  letter-spacing: -0.035em;
}
.flagship .body {
  grid-area: body;
}
.flagship figure {
  grid-area: shot;
}
.problem {
  margin: 0;
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}
dl {
  margin: 20px 0 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 15px;
  line-height: 1.5;
}
dl div {
  display: grid;
  grid-template-columns: 84px minmax(0, 1fr);
}
dt,
.dates {
  color: var(--text-muted);
}
dd {
  margin: 0;
  text-wrap: pretty;
}
.name {
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}
.name img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.links {
  margin-top: 12px;
  display: flex;
  flex-wrap: wrap;
  column-gap: 24px;
}
.more {
  min-height: 44px;
  font-size: 15px;
  font-weight: 500;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.more:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
figure {
  min-width: 0;
  margin: 0;
}
.shot {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
.sample {
  min-height: 184px;
  padding: 24px 20px;
  border-radius: var(--radius-lg);
  background: color-mix(in srgb, var(--brand) 14%, var(--surface));
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.sample.dark {
  background: var(--ev-bg);
}
figcaption {
  margin-top: 10px;
  font-size: 13px;
  line-height: 1.45;
  color: var(--text-muted);
}
@container landing (max-width: 1000px) {
  .row {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  }
  .row h3 {
    grid-column: 1 / -1;
  }
  .flagship {
    grid-template: 'name' auto 'shot' auto 'body' auto / minmax(0, 1fr);
  }
  .flagship h3 {
    grid-column: auto;
  }
}
@container landing (max-width: 720px) {
  header {
    margin-bottom: 36px;
  }
  h2 {
    font-size: 34px;
  }
  header p {
    font-size: 17px;
  }
  .row {
    grid-template-columns: minmax(0, 1fr);
    padding: 36px 0;
    gap: 16px;
  }
  .flagship h3 {
    font-size: 32px;
  }
}
</style>
