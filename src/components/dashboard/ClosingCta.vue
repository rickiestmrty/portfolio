<script setup>
import { closing } from '@/data/dashboard'
import { profile } from '@/data/profile'
</script>

<template>
  <section class="cta" aria-labelledby="cta-title">
    <h2 id="cta-title">{{ closing.title }}</h2>
    <div>
      <p>{{ closing.text }}</p>
      <a :href="`mailto:${profile.email}`" class="btn" data-cta="email" data-place="closing">Contact me</a>
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding: 96px max(var(--main-pad-x), calc((100% - var(--content-max)) / 2));
  background: var(--accent);
  color: var(--on-brand);
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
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
  margin: 0 0 20px;
  font-size: 18px;
  line-height: 1.5;
  color: var(--on-brand-muted);
}
.btn {
  height: 48px;
  padding: 0 22px;
  border-radius: var(--radius-md);
  background: var(--on-brand);
  color: var(--accent);
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  transition: background 0.15s;
}
.btn:hover {
  background: var(--accent-soft);
}
.btn:focus-visible {
  outline-color: var(--on-brand);
}
@container landing (max-width: 900px) {
  .cta {
    padding-block: 64px;
    grid-template-columns: minmax(0, 1fr);
  }
  h2 {
    font-size: 40px;
  }
}
@container landing (max-width: 720px) {
  h2 {
    font-size: 34px;
  }
}
</style>
