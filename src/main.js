import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { startTracking } from './tracking'
import './style.css'

const app = createApp(App).use(router)

// The build puts each page's HTML inside #app for crawlers. Mounting replaces it, so wait for the
// route first to go straight from that HTML to the live page.
router.isReady().then(() => {
  app.mount('#app')
  document.documentElement.classList.remove('intro-pending')
  startTracking()
})
