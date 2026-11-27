import { site } from "#shared/site";

export default defineEventHandler((event) => {
  setResponseHeader(event, "content-type", "application/manifest+json");
  return JSON.stringify({
    name: site.name,
    short_name: site.shortName,
    description: site.description,
    lang: "pl",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: site.themeColor,
    icons: [
      { src: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  });
});
