// Used only by scripts/prerender.js at build time. The browser starts from main.js.
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import router from './router'

export { notFound, pages } from './data/pages'
export { structuredData } from './structuredData'

export async function render(path) {
  await router.push(path)
  return renderToString(createSSRApp(App).use(router))
}
