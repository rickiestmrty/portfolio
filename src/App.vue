<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppSidebar from './components/AppSidebar.vue'
import IntroSequence from './components/IntroSequence.vue'

const route = useRoute()
const navOpen = ref(false)

// The intro plays once per browser (a localStorage flag) and is skipped for reduced motion.
// Dashboard only: it builds the hero portrait. index.html makes the same check, keep the two in step.
const INTRO_KEY = 'intro-rain-seen'
const readSeen = () => {
  try {
    return localStorage.getItem(INTRO_KEY) === '1'
  } catch {
    return false
  }
}
const showIntro = ref(
  !import.meta.env.SSR &&
    route.name === 'dashboard' &&
    !readSeen() &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
)
const onIntroDone = () => {
  showIntro.value = false
  try {
    localStorage.setItem(INTRO_KEY, '1')
  } catch {}
}

watch(() => route.fullPath, () => (navOpen.value = false))

// <main> scrolls, not the window, so the router's scrollBehavior cannot do this.
const mainEl = ref(null)
watch(
  () => route.path,
  () => mainEl.value?.scrollTo({ top: 0, left: 0, behavior: 'instant' }),
  { flush: 'post' },
)

// Pages fade in on a page change, not on first load, so the prerendered page shows right away.
const navigated = ref(false)
watch(() => route.path, () => (navigated.value = true))

const onKey = (e) => {
  if (e.key === 'Escape') navOpen.value = false
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <!-- intro-playing holds page-load animations until the intro is gone. -->
  <div class="shell" :class="{ 'intro-playing': showIntro }">
    <AppHeader :nav-open="navOpen" @toggle-nav="navOpen = !navOpen" />
    <div class="body">
      <AppSidebar :open="navOpen" @close="navOpen = false" />
      <main ref="mainEl" class="main">
        <RouterView v-slot="{ Component, route: shown }">
          <!-- Keyed by path so moving between two projects also counts as a page change. Pages need a single root element. -->
          <component :is="Component" :key="shown.path" :class="{ 'page-in': navigated }" />
        </RouterView>
      </main>
    </div>
  </div>
  <IntroSequence v-if="showIntro" @done="onIntroDone" />
</template>

<style scoped>
.shell {
  height: 100vh;
  height: 100dvh;
  display: flex;
  flex-direction: column;
}
.body {
  flex: 1;
  display: flex;
  min-height: 0;
  position: relative;
}
.main {
  /* Full-bleed pages read these to cancel the padding. */
  --main-pad-y: 32px;
  --main-pad-x: 40px;
  flex: 1;
  min-width: 0;
  overflow: auto;
  padding: var(--main-pad-y) var(--main-pad-x);
}
/* An animation, not <Transition>: the new page is swapped in at once and never waits for the old one to leave.
   :deep because the router creates the page element, so it does not get this component's scope. */
.main > :deep(.page-in) {
  animation: page-in 0.28s ease-out;
}
@keyframes page-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .main > :deep(.page-in) {
    animation: none;
  }
}
@media (max-width: 1024px) {
  .main {
    --main-pad-y: 24px;
    --main-pad-x: 24px;
  }
}
@media (max-width: 768px) {
  .main {
    --main-pad-y: 20px;
    --main-pad-x: 16px;
  }
}
</style>
