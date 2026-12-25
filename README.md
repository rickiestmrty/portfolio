# Portfolio

SaaS-style portfolio for Nestor Desabille. Vue 3 + Vite + Vue Router.

## Run

```bash
npm install
npm run dev
```

## Structure

- `src/data/projects.js`: sidebar projects. Add an entry to add a nav item and a page.
- `src/data/profile.js`: name, initials, email and profile photo.
- `src/components/AppHeader.vue`: title (left); the two main calls to action and profile menu (right).
- `src/components/ProfileMenu.vue`: avatar dropdown with Profile, Contact, Resume, LinkedIn and Logout.
- `src/components/AppSidebar.vue`: Dashboard, Hire me, In-house developer, then the project nav.
- `src/components/PlaceholderPage.vue`: placeholder layout used by every page.
- `src/views/`: route pages (project, hire me, profile).
- `src/data/inHouse.js`: In-house developer page content and FAQ.
- `src/data/pages.js`: title and description per route. Also feeds `sitemap.xml`.
- `scripts/prerender.js`: writes static HTML per route, `sitemap.xml` and `robots.txt` after the build.
- `src/style.css`: design tokens (colors, radius, fonts).
