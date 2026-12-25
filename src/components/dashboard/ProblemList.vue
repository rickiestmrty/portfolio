<script setup>
import { problems } from '@/data/inHouse'
</script>

<template>
  <section class="section" aria-labelledby="problems-title">
    <div class="intro">
      <h2 id="problems-title">Does this sound like your company?</h2>
      <p>These are the problems I have already worked on.</p>
      <RouterLink to="/in-house-developer" class="more">What I’d do for you</RouterLink>
    </div>
    <ul>
      <li v-for="p in problems" :key="p.title">
        <RouterLink :to="`/projects/${p.work}`">
          <span class="title">{{ p.title }}</span>
          <span class="link">
            {{ p.linkLabel }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.section {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 32px 56px;
}
.intro {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
h2 {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
p {
  margin: 0;
  font-size: 16px;
  line-height: 1.55;
  color: var(--text-muted);
}
.more {
  padding: 4px 0;
  font-size: 15px;
  font-weight: 500;
  color: var(--accent);
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
}
.more:hover {
  text-decoration-thickness: 2px;
}
ul {
  margin: 0;
  padding: 0;
  list-style: none;
  border-bottom: 1px solid var(--border);
}
li {
  border-top: 1px solid var(--border);
}
li a {
  padding: 20px 0;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px 24px;
}
.title {
  font-size: 19px;
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.01em;
  transition: color 0.15s;
}
.link {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  color: var(--text-muted);
  transition: color 0.15s;
}
.link svg {
  transition: transform 0.2s;
}
li a:hover .title,
li a:hover .link {
  color: var(--accent);
}
li a:hover svg {
  transform: translateX(4px);
}
@media (max-width: 1100px) {
  .section {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 960px) {
  h2 {
    font-size: 28px;
  }
}
@media (max-width: 560px) {
  li a {
    padding: 16px 0;
    flex-direction: column;
  }
  .title {
    font-size: 17px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .link svg {
    transition: none;
  }
}
</style>
