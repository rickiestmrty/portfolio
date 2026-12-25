<script setup>
import { featured } from '@/data/dashboard'
import { findProject } from '@/data/projects'

const project = findProject(featured.slug)
const { image } = featured
</script>

<template>
  <section aria-labelledby="featured-title">
    <header>
      <h2 id="featured-title">{{ featured.title }}</h2>
      <div class="lead">
        <p>{{ featured.text }}</p>
        <div class="actions">
          <RouterLink :to="`/projects/${project.slug}`" class="btn" :data-cta="`project-${project.slug}`" data-place="featured">Explore {{ project.name }}</RouterLink>
          <a :href="featured.demo" target="_blank" rel="noopener noreferrer" class="demo" :data-cta="`live-${project.slug}`" data-place="featured" aria-label="Open the live demo (opens in a new tab)">
            Open the live demo
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
          </a>
        </div>
      </div>
    </header>

    <figure>
      <picture>
        <!-- The full screen is too small to read on a phone, so phones get the app's own phone layout. -->
        <source media="(max-width: 600px)" :srcset="image.mobile.src" :width="image.mobile.width" :height="image.mobile.height" />
        <img :src="image.src" :width="image.width" :height="image.height" :alt="image.alt" loading="lazy" />
      </picture>
      <figcaption>{{ image.caption }}</figcaption>
    </figure>

    <div class="details">
      <dl class="metrics">
        <div v-for="m in project.metrics.items" :key="m.label">
          <dt>{{ m.label }}</dt>
          <dd>{{ m.value }}</dd>
        </div>
      </dl>
      <div class="points">
        <div v-for="p in featured.points" :key="p.title">
          <h3>{{ p.title }}</h3>
          <p>{{ p.text }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
header {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 6fr);
  gap: 24px 64px;
  align-items: end;
}
h2 {
  margin: 0;
  font-size: 52px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.04em;
  text-wrap: balance;
}
p {
  margin: 0;
  text-wrap: pretty;
}
.lead p {
  font-size: 17px;
  line-height: 1.55;
}
.actions {
  margin-top: 20px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 24px;
}
.btn {
  height: 48px;
  padding: 0 22px;
  border-radius: var(--radius-md);
  background: var(--accent);
  color: var(--on-brand);
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  transition: background 0.15s;
}
.btn:hover {
  background: var(--accent-deep);
}
.demo {
  min-height: 44px;
  font-size: 15px;
  font-weight: 500;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.demo:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
figure {
  margin: 56px 0 0;
}
figure img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 48px -36px rgba(24, 24, 27, 0.35);
}
figcaption {
  margin-top: 12px;
  font-size: 13px;
  color: var(--text-muted);
}
.details {
  margin-top: 56px;
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 9fr);
  gap: 40px 64px;
}
.metrics {
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.metrics div {
  display: flex;
  flex-direction: column-reverse;
}
dt {
  font-size: 16px;
  color: var(--text-muted);
}
dd {
  margin: 0;
  font-size: 64px;
  font-weight: 600;
  line-height: 1.05;
  letter-spacing: -0.045em;
  color: var(--accent);
}
.points {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px 40px;
}
h3 {
  margin: 0 0 6px;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.points p {
  font-size: 16px;
  line-height: 1.55;
  color: var(--text-muted);
}
@container landing (max-width: 900px) {
  header,
  .details {
    grid-template-columns: minmax(0, 1fr);
  }
  h2 {
    font-size: 42px;
  }
  figure,
  .details {
    margin-top: 40px;
  }
  .metrics {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 16px 56px;
  }
}
@container landing (max-width: 720px) {
  h2 {
    font-size: 34px;
  }
  dd {
    font-size: 48px;
  }
  .metrics {
    gap: 16px 36px;
  }
  .points {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
}
</style>
