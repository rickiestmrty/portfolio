import { createMemoryHistory, createRouter, createWebHistory } from 'vue-router'
import DashboardView from './views/DashboardView.vue'
import ProjectView from './views/ProjectView.vue'
import HireMeView from './views/HireMeView.vue'
import InHouseView from './views/InHouseView.vue'
import ProfileView from './views/ProfileView.vue'
import NotFoundView from './views/NotFoundView.vue'
import { pageFor } from './data/pages'

// The two redirects are also in vercel.json, so crawlers get a real redirect on the live site.
const routes = [
  { path: '/', redirect: '/dashboard' },
  { path: '/dashboard', name: 'dashboard', component: DashboardView },
  { path: '/projects/:slug', name: 'project', component: ProjectView, props: true },
  { path: '/hire-me', name: 'hire-me', component: HireMeView },
  { path: '/in-house-developer', name: 'in-house-developer', component: InHouseView },
  // Old name of the Hire me page. Kept so existing links still work.
  { path: '/settings', redirect: '/hire-me' },
  { path: '/profile', name: 'profile', component: ProfileView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]

const router = createRouter({
  // The prerender step runs in Node, where there is no browser history.
  history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
  routes,
})

// Keep the tab title and the Open Graph tags in step with the page.
const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

router.afterEach((to) => {
  if (import.meta.env.SSR) return
  const { title, description } = pageFor(to.path)
  document.title = title
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
})

export default router
