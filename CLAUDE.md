# CLAUDE.md

Personal portfolio built as a SaaS-style dashboard.

- Stack: Vue 3 (`<script setup>`), Vite, Vue Router. No UI library.
- Styles: scoped CSS per component. Use the CSS variables in `src/style.css`. Do not hard-code new colors.
- Font: Geist (body), Geist Mono (small labels). Loaded in `index.html`.
- Routes: `/dashboard`, `/projects/:slug`, `/hire-me`, `/in-house-developer`, `/profile`. `/` redirects to `/dashboard`, `/settings` redirects to `/hire-me` (both in `src/router.js` and `vercel.json`, keep them in step). Any other address shows `NotFoundView.vue`, built as `404.html`. There is no SPA rewrite, so a route without an entry in `src/data/pages.js` is a 404 on the live site.
- Page titles and Open Graph text live in `src/data/pages.js`. Add an entry there for every new route. It also adds the route to `sitemap.xml`, unless it has `unlisted: true`.
- Audience: US companies that need software but don't sell it (not software companies or agencies). Write copy for a business owner, not a developer.
- No hiring status (open to roles, notice period, start date) on the dashboard. It belongs on the In-house developer and Hire me pages only.
- Hire me page is unlisted: the only link to it is "See my salary range" on the In-house developer page. Do not link it from the sidebar, header or dashboard.
- The hero and the header show the same two CTAs: "What I can do" (primary, In-house developer page) and "Get in touch" (email).
- Hire me page: the form is on the left and the range and offer panel stays in view on the right. On narrow pages a bar at the bottom shows the range instead. Fixed terms (`terms` in `src/data/settings.js`) are plain facts, not controls. The range is `baseRange` plus premiums in `src/data/settings.js`. That file ships to the browser, so never put a lowest acceptable figure in it.
- In-house developer page uses the dashboard's bands and `ClosingCta`, so its container is also named `landing`.
- In-house developer page content and FAQ live in `src/data/inHouse.js`. The FAQ is also published as structured data (`src/structuredData.js`).
- `npm run build` renders every route to static HTML (`scripts/prerender.js`), because most AI crawlers do not run JavaScript. Components must render in Node: use `window` and `document` only in `onMounted` or event handlers.
- Canonical links and `sitemap.xml` need the site URL: `SITE_URL`, or Vercel's `VERCEL_PROJECT_PRODUCTION_URL`. Without either they are skipped.
- Every project page starts with `ProjectHeader.vue`: a full-width band with the logo, name, one lead text and the facts (role, work type, dates, industry) from `projects.js`. Each view sets the band color with `--band`.
- Project case blocks (Problem / What I built / Result) live in `study` in `src/data/projects.js`. `TODO` values are facts still to fill in.
- Tab icon: a white N on `--accent`. `public/favicon.svg` is the source. `favicon.ico` and `apple-touch-icon.png` (square, phones round it) are drawn from the same shape. If one changes, redo all three.
- `public/resume.pdf` is the Resume button's file. It is a placeholder until replaced.
- Project list lives in `src/data/projects.js`. Profile info lives in `src/data/profile.js`.
- The dashboard is the landing page: `HeroSection`, `TestimonialQuote`, `IndustryList`, `FeaturedProject`, `CapabilityList`, `ClosingCta` in `src/components/dashboard/`. Its text and pictures live in `src/data/dashboard.js`. Industry names, roles, dates and metrics come from `src/data/projects.js`. Its sections use container queries (`@container landing`), not media queries, because the sidebar takes part of the window.
- `TechBackdrop.vue` prints the tech logos (`src/data/techLogos.js`) behind the hero. It is meant to be barely visible. Keep it that way.
- `assets/go-overbooked/` has real Go Overbooked screenshots. Never add one that shows guest names. Projects without screenshots show a working sample from `src/components/dashboard/previews/`, captioned as made-up data.
- `assets/derder-arsolon/` has real screenshots of the dental clinic's landing page (text and link in `src/data/derderArsolon.js`). The project page is a showcase of it, not a demo. The work is the landing page and its appointment request, not a clinic management system. Keep the copy to that.
- My photo: `assets/me-avatar.webp` (square, avatars) and `assets/me-cutout.webp` (no background) are both made from `assets/me-photo.webp`. The dashboard hero shows `assets/me-binary.webp`, the cutout drawn in dark 1s and 0s by `scripts/binary-portrait.py`. The script also writes `assets/me-twinkle.webp`, which `PortraitTwinkle.vue` uses to darken one random digit at a time. If the photo changes, redo all three, then update the cutout size in `src/data/profile.js` and the alt text in `HeroSection.vue`. Earlier photos are in `assets/old-photo/`.
- Intro (`IntroSequence.vue`): 1s and 0s fall on black and build the hero portrait in its real position (`data-intro-target` in `HeroSection.vue`), then the black fades into the dashboard. If the portrait is below the fold (phones), the page is scrolled to it during the build, then scrolls back to the top. It must take under 2 seconds in total. Plays once per browser, on `/dashboard` only. `App.vue` and `index.html` both check when it plays: keep the path and the `localStorage` key the same in both.
- Page-load animations must leave content visible if they never run, and pause under `.intro-playing` (set in `App.vue`).
- Analytics: Vercel Web Analytics, set up in `src/tracking.js`. Every CTA needs `data-cta` (what it does) and `data-place` (where it sits). Every `RangeSlider` needs `track-as`. Never send salary figures.
- Microsoft Clarity (session recordings) is the script in the `<head>` of `index.html`. It also runs in `npm run dev`. It records what is on the page, so never render anything private.
- Page content is placeholder for now (`PlaceholderPage.vue`). Replace per view when real content is ready.
- Logout in `ProfileMenu.vue` is a TODO. It only navigates to `/`.
- Commands: `npm run dev`, `npm run build`.
