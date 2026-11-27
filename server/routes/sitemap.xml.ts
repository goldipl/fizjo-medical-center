import { galleryImages, team } from "#shared/content";
import { memberPath, staticPages } from "#shared/routes";
import { absoluteUrl } from "#shared/site";

type Entry = { url: string; priority: number; images?: string[] };

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

// Mapa strony z obrazami (zdjecia galerii i zespolu pomagaja w wyszukiwarce grafik).
function entries(): Entry[] {
  return [
    ...staticPages.map((path) => ({
      url: absoluteUrl(path),
      priority: path === "/" ? 1 : path === "/polityka-prywatnosci/" ? 0.3 : 0.8,
      ...(path === "/zdjecia/" && { images: galleryImages.map((img) => absoluteUrl(img.src)) }),
      ...(path === "/zespol/" && { images: team.map((p) => absoluteUrl(p.photo)) }),
    })),
    ...team.map((person) => ({
      url: absoluteUrl(memberPath(person.slug)),
      priority: 0.6,
      images: [absoluteUrl(person.photo)],
    })),
  ];
}

export default defineEventHandler((event) => {
  const urls = entries().map(({ url, priority, images = [] }) =>
    [
      "<url>",
      `<loc>${escapeXml(url)}</loc>`,
      ...images.map((src) => `<image:image>\n<image:loc>${escapeXml(src)}</image:loc>\n</image:image>`),
      `<priority>${priority}</priority>`,
      "</url>",
    ].join("\n"),
  );
  setResponseHeader(event, "content-type", "application/xml; charset=utf-8");
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
});
