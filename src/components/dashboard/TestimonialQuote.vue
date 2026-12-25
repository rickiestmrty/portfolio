<script setup>
import { testimonial } from '@/data/dashboard'
</script>

<template>
  <figure>
    <blockquote>
      <p>“{{ testimonial.intro }} <strong>{{ testimonial.point }}</strong>”</p>
    </blockquote>
    <figcaption>
      <span class="name">{{ testimonial.name }}</span>
      <span>{{ testimonial.role }}</span>
      <span>{{ testimonial.company }}</span>
      <a :href="testimonial.source" target="_blank" rel="noopener noreferrer" data-cta="linkedin" data-place="testimonial" aria-label="See it on LinkedIn (opens in a new tab)">
        See it on LinkedIn
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
      </a>
    </figcaption>
  </figure>
</template>

<style scoped>
/* Same columns as the industry rows below: the label on the left, the words on the right. */
figure {
  margin: 0;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 16fr);
  gap: 24px 40px;
}
blockquote {
  grid-area: 1 / 2;
  margin: 0;
}
p {
  margin: 0;
  /* The opening quote mark hangs outside, so the lines start on the same edge. */
  text-indent: -0.42em;
  font-size: 30px;
  line-height: 1.32;
  letter-spacing: -0.02em;
  color: var(--text-muted);
  text-wrap: pretty;
}
strong {
  font-weight: 500;
  color: var(--text);
}
figcaption {
  grid-area: 1 / 1;
  padding-top: 8px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-muted);
}
.name {
  font-weight: 600;
  color: var(--text);
}
a {
  align-self: flex-start;
  min-height: 44px;
  font-weight: 500;
  color: var(--accent);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
@container landing (max-width: 1000px) {
  figure {
    grid-template-columns: minmax(0, 1fr);
  }
  blockquote,
  figcaption {
    grid-area: auto;
  }
  figcaption {
    padding-top: 0;
  }
  p {
    font-size: 26px;
  }
}
@container landing (max-width: 720px) {
  p {
    font-size: 21px;
    line-height: 1.4;
    letter-spacing: -0.015em;
  }
}
</style>
