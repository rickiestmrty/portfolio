<script setup>
import ProfileMenu from './ProfileMenu.vue'
import { profile } from '@/data/profile'

defineProps({ navOpen: Boolean })
defineEmits(['toggle-nav'])
</script>

<template>
  <header class="header">
    <div class="start">
      <button
        type="button"
        class="menu-btn"
        :aria-label="navOpen ? 'Close navigation' : 'Open navigation'"
        :aria-expanded="navOpen"
        aria-controls="app-sidebar"
        @click="$emit('toggle-nav')"
      >
        <svg v-if="navOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
        <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
      </button>
      <RouterLink to="/" class="brand">{{ profile.firstName }}<span class="brand-rest">'s Portfolio</span></RouterLink>
    </div>
    <div class="actions">
      <!-- Same two calls to action as the dashboard hero (HeroSection.vue). -->
      <a :href="`mailto:${profile.email}`" class="btn contact" data-cta="email" data-place="header">Get in touch</a>
      <RouterLink to="/in-house-developer" class="btn primary" data-cta="in-house" data-place="header">What I can do</RouterLink>
      <ProfileMenu />
    </div>
  </header>
</template>

<style scoped>
.header {
  height: var(--header-h);
  flex-shrink: 0;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--surface);
  border-bottom: 1px solid var(--border);
  position: relative;
  z-index: 30;
}
.start {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.btn {
  height: 40px;
  padding: 0 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  color: var(--text);
  font-size: 14px;
  font-weight: 500;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: background 0.15s, border-color 0.15s;
}
.btn:hover {
  background: var(--hover);
}
.btn.primary {
  border-color: var(--text);
  background: var(--text);
  color: var(--on-brand);
}
.btn.primary:hover {
  border-color: var(--accent);
  background: var(--accent);
}
.brand {
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.menu-btn {
  display: none;
  width: 44px;
  height: 44px;
  margin-left: -10px;
  padding: 0;
  border: 0;
  border-radius: var(--radius-md);
  background: transparent;
  color: var(--text);
  cursor: pointer;
  place-items: center;
  flex-shrink: 0;
}
.menu-btn:hover {
  background: var(--hover);
}
@media (max-width: 768px) {
  .header {
    padding: 0 16px;
  }
  .actions {
    gap: 4px;
  }
  .menu-btn {
    display: grid;
  }
}
/* No room for the full name and both buttons next to each other on a phone. */
@media (max-width: 560px) {
  .brand-rest {
    display: none;
  }
  .btn {
    padding: 0 10px;
  }
}
/* The email link is also in the hero and the profile menu, so the name keeps its place here. */
@media (max-width: 400px) {
  .contact {
    display: none;
  }
}
</style>
