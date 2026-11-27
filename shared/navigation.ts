export type NavLink = { label: string; href: string; description?: string };

// Rozwijane menu "Oferta" w naglowku.
export const offerMenu: { title: string; href: string; links: NavLink[] }[] = [
  {
    title: "Fizjoterapia",
    href: "/oferta/",
    links: [
      { label: "Kinezyterapia", href: "/oferta/#kinezyterapia" },
      { label: "Terapia manualna", href: "/oferta/#terapia-manualna" },
      { label: "Terapia czaszkowo-krzyżowa", href: "/oferta/#terapia-czaszkowo-krzyzowa-tck" },
      { label: "Fizykoterapia", href: "/oferta/#fizykoterapia" },
      { label: "Masaż leczniczy", href: "/oferta/#masaz-leczniczy" },
      { label: "Rehabilitacja domowa", href: "/oferta/#rehabilitacja-domowa" },
    ],
  },
  {
    title: "Nowoczesne terapie",
    href: "/oferta/",
    links: [
      { label: "Fala uderzeniowa", href: "/falauderzeniowa/", description: "Nieinwazyjne leczenie bólu i stanów zapalnych" },
      { label: "TR-Therapy", href: "/trtherapy/", description: "Terapia radiofalowa ukierunkowana" },
    ],
  },
  {
    title: "Zabiegi upiększające",
    href: "/zabiegi-upiekszajace/",
    links: [
      { label: "Twarz", href: "/twarz/" },
      { label: "Masaże relaksacyjne", href: "/masaze-relaksacyjne/" },
      { label: "Modelowanie sylwetki", href: "/modelowanie-sylwetki/" },
    ],
  },
];

export const mainNav: (NavLink & { mega?: boolean })[] = [
  { label: "O nas", href: "/#o-nas" },
  { label: "Oferta", href: "/oferta/", mega: true },
  { label: "Zespół", href: "/zespol/" },
  { label: "Cennik", href: "/cennik/" },
  { label: "Dla pacjenta", href: "/dla-pacjenta/" },
  { label: "Galeria", href: "/zdjecia/" },
  { label: "Kontakt", href: "/kontakt/" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Oferta",
    links: [
      { label: "Wszystkie zabiegi", href: "/oferta/" },
      { label: "Fala uderzeniowa", href: "/falauderzeniowa/" },
      { label: "TR-Therapy", href: "/trtherapy/" },
      { label: "Zabiegi upiększające", href: "/zabiegi-upiekszajace/" },
      { label: "Cennik", href: "/cennik/" },
    ],
  },
  {
    title: "Centrum",
    links: [
      { label: "O nas", href: "/#o-nas" },
      { label: "Zespół", href: "/zespol/" },
      { label: "Dla pacjenta", href: "/dla-pacjenta/" },
      { label: "Galeria", href: "/zdjecia/" },
      { label: "Kontakt i dojazd", href: "/kontakt/" },
      { label: "Polityka prywatności", href: "/polityka-prywatnosci/" },
    ],
  },
];
