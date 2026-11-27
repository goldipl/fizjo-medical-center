import type { MetadataRoute } from "next";
import { galleryImages, team } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

const pages = [
  "/",
  "/oferta/",
  "/cennik/",
  "/falauderzeniowa/",
  "/trtherapy/",
  "/zabiegi-upiekszajace/",
  "/twarz/",
  "/masaze-relaksacyjne/",
  "/modelowanie-sylwetki/",
  "/zespol/",
  "/zdjecia/",
  "/dla-pacjenta/",
  "/kontakt/",
  "/polityka-prywatnosci/",
];

// Mapa strony z obrazami (zdjecia galerii i zespolu pomagaja w wyszukiwarce grafik).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({
      url: absoluteUrl(path),
      priority: path === "/" ? 1 : path === "/polityka-prywatnosci/" ? 0.3 : 0.8,
      ...(path === "/zdjecia/" && { images: galleryImages.map((img) => absoluteUrl(img.src)) }),
      ...(path === "/zespol/" && { images: team.map((p) => absoluteUrl(p.photo)) }),
    })),
    ...team.map((person) => ({
      url: absoluteUrl(`/${person.slug}/`),
      priority: 0.6,
      images: [absoluteUrl(person.photo)],
    })),
  ];
}
