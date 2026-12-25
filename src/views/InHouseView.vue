<script setup>
import ClosingCta from '@/components/dashboard/ClosingCta.vue'
import { faqs, fit, problems } from '@/data/inHouse'
import { profile } from '@/data/profile'
import { findProject } from '@/data/projects'

const items = problems.map((p) => ({ ...p, logo: findProject(p.work).logo }))
</script>

<template>
  <div class="landing">
    <section class="band white hero">
      <h1>An in-house developer for US companies that don’t sell software</h1>
      <div>
        <p class="lead">
          Your business runs on software even if you never sell any. I’m {{ profile.name }}, a full stack developer in
          {{ profile.location }}. I want to join one company full-time, learn how it works, and build and look after the
          systems it depends on.
        </p>
        <div class="actions">
          <RouterLink to="/hire-me" class="btn primary" data-cta="hire-me" data-place="in-house-hero">See my salary range</RouterLink>
          <a :href="`mailto:${profile.email}`" class="btn" data-cta="email" data-place="in-house-hero">Email me</a>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="problems-title">
      <h2 id="problems-title">Problems I can take off your hands.</h2>
      <ul class="problems">
        <li v-for="p in items" :key="p.title">
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
          <RouterLink :to="`/projects/${p.work}`" class="more" :data-cta="`project-${p.work}`" data-place="in-house-problems">
            <img :src="p.logo" alt="" />
            {{ p.linkLabel }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </RouterLink>
        </li>
      </ul>
    </section>

    <section class="band white" aria-labelledby="fit-title">
      <h2 id="fit-title">Are we a good fit?</h2>
      <div class="fit">
        <div class="yes">
          <h3>Probably yes</h3>
          <ul>
            <li v-for="item in fit.good" :key="item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
              {{ item }}
            </li>
          </ul>
        </div>
        <div class="no">
          <h3>Probably not</h3>
          <ul>
            <li v-for="item in fit.bad" :key="item">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" /></svg>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions companies ask.</h2>
      <dl class="faq">
        <div v-for="f in faqs" :key="f.question">
          <dt>{{ f.question }}</dt>
          <dd>{{ f.answer }}</dd>
        </div>
      </dl>
    </section>

    <ClosingCta />
  </div>
</template>

<style scoped>
.landing {
  /* Same container name as the dashboard, because ClosingCta sizes itself to it. */
  container: landing / inline-size;
  margin: calc(var(--main-pad-y) * -1) calc(var(--main-pad-x) * -1);
}
.band {
  /* Full-bleed background, with the content kept to the same width as other pages. */
  padding: 96px max(var(--main-pad-x), calc((100% - var(--content-max)) / 2));
}
.band.white {
  background: var(--surface);
  border-block: 1px solid var(--border);
}
.hero {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 24px 64px;
  align-items: start;
}
.band.hero {
  border-top: 0;
}
h1 {
  margin: 0;
  font-size: clamp(44px, 5.2cqi, 60px);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.045em;
  text-wrap: balance;
}
.lead {
  margin: 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--text-muted);
  text-wrap: pretty;
}
.actions {
  margin-top: 28px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.btn {
  height: 48px;
  padding: 0 22px;
  border: 1px solid var(--border-dashed);
  border-radius: var(--radius-md);
  background: var(--surface);
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  transition: background 0.15s;
}
.btn:hover {
  background: var(--hover);
}
.btn.primary {
  border-color: var(--accent);
  background: var(--accent);
  color: var(--on-brand);
}
.btn.primary:hover {
  background: var(--accent-deep);
}
h2 {
  margin: 0 0 48px;
  font-size: 44px;
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.035em;
  text-wrap: balance;
}
h3 {
  margin: 0;
  font-size: 26px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.problems,
.fit ul {
  margin: 0;
  padding: 0;
  list-style: none;
}
.problems {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 56px 48px;
}
.problems li {
  padding-top: 20px;
  border-top: 2px solid var(--accent);
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.problems p {
  max-width: 52ch;
  margin: 12px 0 8px;
  font-size: 17px;
  line-height: 1.5;
  color: var(--text-muted);
  text-wrap: pretty;
}
.more {
  min-height: 44px;
  /* Keeps the links of a row on one line when the texts differ in length. */
  margin-top: auto;
  font-size: 15px;
  font-weight: 500;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.more:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.more img {
  width: 22px;
  height: 22px;
  object-fit: contain;
}
.fit {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}
.no {
  padding-left: 48px;
  border-left: 1px solid var(--border);
}
.yes {
  padding-right: 48px;
}
.yes h3 {
  color: var(--accent);
}
.fit ul {
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.fit li {
  display: grid;
  grid-template-columns: 24px minmax(0, 1fr);
  gap: 12px;
  font-size: 17px;
  line-height: 1.5;
  text-wrap: pretty;
}
.no li {
  color: var(--text-muted);
}
.fit svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.yes svg {
  color: var(--accent);
}
.faq {
  margin: 0;
}
.faq div {
  padding: 28px 0;
  border-top: 1px solid var(--border-dashed);
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 8px 48px;
}
.faq div:last-child {
  padding-bottom: 0;
}
.faq dt {
  font-size: 19px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.015em;
  text-wrap: balance;
}
.faq dd {
  margin: 0;
  font-size: 17px;
  line-height: 1.55;
  color: var(--text-muted);
  text-wrap: pretty;
}
@container landing (max-width: 900px) {
  .band {
    padding-block: 72px;
  }
  .hero {
    grid-template-columns: minmax(0, 1fr);
  }
  .lead {
    max-width: 60ch;
  }
}
@container landing (max-width: 720px) {
  .band {
    padding-block: 56px;
  }
  .band.hero {
    padding-top: 36px;
  }
  h1 {
    font-size: clamp(36px, 10cqi, 52px);
  }
  .lead {
    font-size: 17px;
  }
  h2 {
    margin-bottom: 32px;
    font-size: 34px;
  }
  h3 {
    font-size: 23px;
  }
  .problems,
  .fit,
  .faq div {
    grid-template-columns: minmax(0, 1fr);
  }
  .problems {
    gap: 36px;
  }
  .yes {
    padding: 0 0 36px;
  }
  .no {
    padding: 36px 0 0;
    border-left: 0;
    border-top: 1px solid var(--border);
  }
  .faq div {
    padding: 22px 0;
  }
}
</style>
