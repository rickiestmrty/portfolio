<script setup>
import CapabilityList from '@/components/dashboard/CapabilityList.vue'
import ClosingCta from '@/components/dashboard/ClosingCta.vue'
import FeaturedProject from '@/components/dashboard/FeaturedProject.vue'
import HeroSection from '@/components/dashboard/HeroSection.vue'
import IndustryList from '@/components/dashboard/IndustryList.vue'
import TestimonialQuote from '@/components/dashboard/TestimonialQuote.vue'
</script>

<template>
  <div class="landing">
    <HeroSection />
    <div class="band white slim"><TestimonialQuote /></div>
    <div class="band"><IndustryList /></div>
    <div class="band white"><FeaturedProject /></div>
    <div class="band"><CapabilityList /></div>
    <ClosingCta />
  </div>
</template>

<style scoped>
.landing {
  /* The sections size themselves to this width, not the window's, so the sidebar does not throw them off. */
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
/* Sits right under the green hero, so it needs no line on top. */
.band.slim {
  padding-block: 72px;
  border-top: 0;
}
@container landing (max-width: 900px) {
  .band {
    padding-block: 72px;
  }
  .band.slim {
    padding-block: 48px;
  }
}
</style>
