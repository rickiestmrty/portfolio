// Vercel Web Analytics: page views, CTA clicks and slider moves. Browser only, started from main.js.
import { inject, track } from '@vercel/analytics'

// Any element with data-cta (what it does) and data-place (where it sits) is tracked when clicked.
const onClick = (e) => {
  const el = e.target.closest?.('[data-cta]')
  if (!el) return
  flushSlider()
  track('CTA click', { cta: el.dataset.cta, place: el.dataset.place })
}

// Arrow keys fire one change per press, so wait for the slider to rest and send only where it ended up.
const SLIDER_REST = 1000
let pending = null
let timer

function flushSlider() {
  clearTimeout(timer)
  if (!pending) return
  track('Slider change', pending)
  pending = null
}

export function trackSlider(slider, value) {
  if (pending && pending.slider !== slider) flushSlider()
  pending = { slider, value }
  clearTimeout(timer)
  timer = setTimeout(flushSlider, SLIDER_REST)
}

export function startTracking() {
  inject(
    {
      // Development mode logs events to the console and sends nothing.
      mode: import.meta.env.DEV ? 'development' : 'production',
      basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH,
    },
    // Set by Vercel during its build.
    import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG,
  )
  // Capture phase: runs before the click changes the page or closes the menu the link is in.
  document.addEventListener('click', onClick, true)
  window.addEventListener('pagehide', flushSlider)
}
