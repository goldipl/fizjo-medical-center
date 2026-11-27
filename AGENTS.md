# FizjoMedica 2027 – notes for coding agents

Nuxt 4 site generated as static HTML (`nuxt generate` → `.output/public`, deployed over FTP to Apache). Content is in Polish.

- `app/` – Vue app (Nuxt 4 `srcDir`): pages, layout, components, composables, utils, `error.vue`.
- `shared/` – plain TypeScript used by both the app and `server/routes/` (import via `#shared/...`). No Vue or Nuxt APIs here.
- `content/*.json` – texts, prices, team, gallery, SEO titles (`content/meta.json`, one key per page or team slug).
- Components are registered by file name without a folder prefix (`components: [{ pathPrefix: false }]`), so file names must stay unique.
- URLs end with a slash (`/oferta/`); keep internal links in that form. A new page needs an entry in `content/meta.json` and in `shared/routes.ts`.
- Images: use `<AppImage>` for photos under `/assets/`; WebP variants come from `scripts/optimize-images.mjs`.
- Before finishing: `npm run lint`, `npm run typecheck`, `npm run build` (a broken internal link fails the build).
