// Podstrony serwisu - zrodlo dla sitemap.xml i listy stron generowanych statycznie (nuxt.config.ts).
// Profile zespolu (/marcin-drewin/ itd.) sa dodawane osobno na podstawie content/team.json.
export const staticPages = [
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

export const memberPath = (slug: string) => `/${slug}/`;
