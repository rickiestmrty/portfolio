<script setup>
import PortraitTwinkle from './PortraitTwinkle.vue'
import TechBackdrop from './TechBackdrop.vue'
import { heroText } from '@/data/dashboard'
import { profile } from '@/data/profile'

// No hiring status here. Availability is only on the In-house developer and Hire me pages.
const facts = [`${profile.experience} of experience`, `Based in ${profile.location}`, 'Works with US teams']
</script>

<template>
  <section class="hero">
    <TechBackdrop />
    <div class="inner">
      <div class="title">
        <p class="who"><strong>{{ profile.name }}</strong>, {{ profile.title }}</p>
        <h1>{{ profile.headline }}</h1>
      </div>
      <div class="copy">
        <p class="text">{{ heroText }}</p>
        <div class="actions">
          <RouterLink to="/in-house-developer" class="btn primary" data-cta="in-house" data-place="hero">What I can do</RouterLink>
          <a :href="`mailto:${profile.email}`" class="btn" data-cta="email" data-place="hero">Get in touch</a>
        </div>
      </div>
      <div class="portrait">
        <img
          class="figure"
          data-intro-target
          :src="profile.cutout.src"
          :width="profile.cutout.width"
          :height="profile.cutout.height"
          :alt="`${profile.name}, in a black T-shirt, drawn in 1s and 0s`"
          fetchpriority="high"
        />
        <PortraitTwinkle />
      </div>
      <ul class="facts">
        <li v-for="f in facts" :key="f">{{ f }}</li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: 72px max(var(--main-pad-x), calc((100% - var(--content-max)) / 2)) 0;
  background: var(--accent);
  color: var(--on-brand);
}
.inner {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  column-gap: 24px;
}
.title {
  grid-area: 1 / 1 / 2 / -1;
}
.copy {
  grid-area: 2 / 1;
  padding-bottom: 56px;
}
.who {
  margin: 0 0 20px;
  font-size: 16px;
  color: var(--on-brand-muted);
}
.who strong {
  font-weight: 600;
  color: var(--on-brand);
}
h1 {
  margin: 0;
  font-size: clamp(44px, 6.1cqi, 72px);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.045em;
  text-wrap: balance;
}
.text {
  max-width: 54ch;
  margin: 28px 0 0;
  font-size: 18px;
  line-height: 1.55;
  color: var(--on-brand-muted);
  text-wrap: pretty;
}
.actions {
  margin-top: 32px;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.btn {
  height: 48px;
  padding: 0 22px;
  border: 1px solid var(--on-brand-muted);
  border-radius: var(--radius-md);
  font-size: 16px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  transition: background 0.15s;
}
.btn:hover {
  background: var(--accent-deep);
}
.btn.primary {
  border-color: var(--on-brand);
  background: var(--on-brand);
  color: var(--accent);
}
.btn.primary:hover {
  background: var(--accent-soft);
}
.btn:focus-visible {
  outline-color: var(--on-brand);
}
/* The photo is cut flat at the chest. The cut stands on the line above the facts.
   It is taller than the text beside it, so the head rises into the free space next to the headline's last line. */
.portrait {
  grid-area: 1 / 2 / 3 / 3;
  position: relative;
  align-self: end;
}
.figure {
  /* White outline along the silhouette. Each shadow also widens the ones before it, so four make an even line.
     The clip removes the outline under the flat cut, so the photo still stands on the line. */
  --o: 2.5px;
  filter: drop-shadow(var(--o) 0 var(--on-brand)) drop-shadow(calc(var(--o) * -1) 0 var(--on-brand))
    drop-shadow(0 var(--o) var(--on-brand)) drop-shadow(0 calc(var(--o) * -1) var(--on-brand));
  clip-path: inset(-8px -8px 0);
  display: block;
  width: 100%;
  height: auto;
}
.facts {
  grid-column: 1 / -1;
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--on-brand-line);
  /* Covers the tech logos across the full width of the hero, so this row stays plain. */
  background: var(--accent);
  box-shadow: 0 0 0 100vmax var(--accent);
  clip-path: inset(0 -100vmax);
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}
.facts li {
  padding: 22px 24px;
  font-size: 16px;
  font-weight: 500;
}
.facts li:first-child {
  padding-left: 0;
}
.facts li + li {
  border-left: 1px solid var(--on-brand-line);
}
@container landing (max-width: 1000px) {
  .hero {
    padding-top: 56px;
  }
  .inner {
    grid-template-columns: minmax(0, 1fr) 280px;
  }
  .facts li {
    padding-inline: 16px;
    font-size: 15px;
  }
}
@container landing (max-width: 720px) {
  .hero {
    padding-top: 36px;
  }
  .inner {
    grid-template-columns: minmax(0, 1fr);
  }
  .title,
  .copy,
  .portrait {
    grid-area: auto;
  }
  .copy {
    padding-bottom: 32px;
  }
  .who {
    margin-bottom: 14px;
  }
  h1 {
    font-size: clamp(38px, 11cqi, 56px);
    text-wrap: wrap;
  }
  .text {
    margin-top: 20px;
    font-size: 17px;
  }
  .actions {
    margin-top: 24px;
  }
  .portrait {
    width: min(260px, 72%);
    justify-self: end;
  }
  .facts {
    grid-template-columns: minmax(0, 1fr);
    padding-block: 8px;
  }
  .facts li,
  .facts li:first-child {
    padding: 12px 0;
  }
  .facts li + li {
    border-left: 0;
    border-top: 1px solid var(--on-brand-line);
  }
}
</style>
