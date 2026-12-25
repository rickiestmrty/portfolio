<script setup>
import ProjectHeader from '@/components/ProjectHeader.vue'
import ProjectCaseStudy from '@/components/ProjectCaseStudy.vue'
import { details, homeShot, phoneShot, siteUrl } from '@/data/derderArsolon'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <div class="page">
    <ProjectHeader
      :project="project"
      lead="A family dental clinic with six branches in Metro Manila. I designed and built the landing page where patients find a branch and ask for a visit."
    >
      <a :href="siteUrl" target="_blank" rel="noopener noreferrer" class="btn" :data-cta="`live-${project.slug}`" data-place="project-header">
        Visit the live site
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
      </a>
    </ProjectHeader>

    <section class="showcase" aria-labelledby="showcase-title">
      <h2 id="showcase-title">The landing page</h2>
      <a :href="siteUrl" target="_blank" rel="noopener noreferrer" class="screens" :data-cta="`live-${project.slug}`" data-place="showcase" aria-label="Visit the live site (opens in a new tab)">
        <img v-bind="homeShot" />
        <img v-bind="phoneShot" class="phone" />
      </a>

      <ul class="details">
        <li v-for="d in details" :key="d.title">
          <img :src="d.image.src" :alt="d.image.alt" width="1280" height="760" loading="lazy" />
          <h3>{{ d.title }}</h3>
          <p>{{ d.text }}</p>
        </li>
      </ul>
    </section>

    <ProjectCaseStudy :slug="project.slug" />
  </div>
</template>

<style scoped>
.page {
  --band: var(--brand-derder-arsolon);
  --band-text: var(--on-brand);
  max-width: var(--content-max);
  margin-inline: auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
  container: dental / inline-size;
}
.btn {
  height: 44px;
  margin-top: 24px;
  padding: 0 18px;
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--brand-derder-arsolon);
  font-size: 15px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn:hover {
  background: color-mix(in srgb, var(--brand-derder-arsolon) 10%, var(--surface));
}
.showcase {
  padding-top: 16px;
}
h2 {
  margin: 0 0 20px;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.025em;
}
img {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
}
/* The columns match the two pictures' proportions, so both end up the same height. */
.screens {
  border-radius: var(--radius-lg);
  display: grid;
  grid-template-columns: minmax(0, 1.684fr) minmax(0, 0.462fr);
  gap: 20px;
  align-items: start;
}
.details {
  margin: 40px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px 24px;
}
h3 {
  margin: 16px 0 0;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.details p {
  margin: 6px 0 0;
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-muted);
  text-wrap: pretty;
}
@container dental (max-width: 760px) {
  .details {
    grid-template-columns: minmax(0, 1fr);
  }
}
@container dental (max-width: 560px) {
  .screens {
    grid-template-columns: minmax(0, 1fr);
  }
  .phone {
    width: min(240px, 70%);
    margin-inline: auto;
  }
}
</style>
