import tailwindcss from "@tailwindcss/vite";
import { team } from "./shared/content";
import { memberPath, staticPages } from "./shared/routes";
import { site } from "./shared/site";

// Statyczne generowanie (`nuxt generate`): gotowa strona trafia do .output/public
// i dziala na zwyklym hostingu (Apache, bez Node.js).
export default defineNuxtConfig({
  compatibilityDate: "2026-11-27",
  modules: ["@nuxt/fonts", "@nuxt/eslint"],
  devtools: { enabled: false },
  telemetry: false,

  css: ["~/assets/css/main.css"],
  vite: { plugins: [tailwindcss()] },

  // Komponenty dostepne pod nazwa pliku (bez prefiksu katalogu), np. <PageHero>, <TeamCard>.
  components: [{ path: "~/components", pathPrefix: false }],

  app: {
    head: {
      htmlAttrs: { lang: "pl" },
      title: site.name,
      meta: [
        { name: "description", content: site.description },
        { name: "theme-color", content: site.themeColor },
        { name: "color-scheme", content: "light" },
        { name: "application-name", content: site.name },
        { name: "author", content: site.author.name },
        { name: "creator", content: site.author.name },
        { name: "publisher", content: site.legalName },
        { name: "robots", content: "index, follow" },
        { name: "googlebot", content: "index, follow, max-video-preview:-1, max-image-preview:large, max-snippet:-1" },
        { name: "category", content: "health" },
        { name: "format-detection", content: "telephone=no, address=no, email=no" },
      ],
      link: [
        { rel: "author", href: site.author.url },
        { rel: "manifest", href: "/manifest.webmanifest" },
        { rel: "icon", href: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
        { rel: "icon", href: "/icon.svg", sizes: "any", type: "image/svg+xml" },
        { rel: "apple-touch-icon", href: "/apple-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
  },

  // CSS jako osobny plik z hashem (cache przegladarki), a nie wklejany do kazdej strony HTML.
  features: { inlineStyles: false },

  experimental: {
    // 404.html renderowany po stronie serwera (pelna tresc), a nie pusta powloka SPA.
    prerenderErrorPages: true,
    // Tresci sa importowane wprost z content/*.json, wiec pliki _payload.json nie sa potrzebne.
    payloadExtraction: false,
    defaults: { nuxtLink: { trailingSlash: "append" } },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      failOnError: true,
      routes: [...staticPages, ...team.map((p) => memberPath(p.slug)), "/sitemap.xml", "/robots.txt", "/manifest.webmanifest"],
      // Adresy stron koncza sie ukosnikiem (/cennik/). Nuxt dodaje tez wersje bez niego (/cennik),
      // ktore zapisalyby ponownie ten sam plik cennik/index.html - pomijamy je.
      ignore: [/^\/[a-z0-9-]+$/],
    },
  },

  // Fonty sa pobierane podczas budowania i serwowane z wlasnego serwera (bez zapytan do Google).
  fonts: {
    defaults: {
      weights: ["400 800"],
      styles: ["normal"],
      subsets: ["latin", "latin-ext"],
      preload: { subsets: ["latin"] },
    },
    families: [
      { name: "Inter", provider: "google" },
      { name: "Plus Jakarta Sans", provider: "google" },
    ],
    assets: { prefix: "/_fonts" },
  },

  typescript: { typeCheck: false },
});
