// Dane kontaktowe i ustawienia calej strony. Zmiany tutaj aktualizuja naglowek, stopke,
// strone kontaktu oraz dane strukturalne (JSON-LD) dla wyszukiwarek.

export const site = {
  name: "Centrum Medyczne FizjoMedica",
  shortName: "FizjoMedica",
  legalName: "Centrum Medyczne FizjoMedica s.c.",
  url: "https://www.fizjomedica.radom.pl",
  domainLabel: "www.fizjomedica.radom.pl",
  tagline: "Fizjoterapia i rehabilitacja w Radomiu",
  description:
    "Centrum Medyczne FizjoMedica w Radomiu – fizjoterapia i rehabilitacja dzieci i dorosłych, terapia manualna, fala uderzeniowa i masaż. Umowy z NFZ i LUX MED.",
  foundingYear: 2012,
  locale: "pl_PL",
  themeColor: "#075a86",

  address: {
    street: "ul. Wierzbicka 90",
    streetAddress: "Wierzbicka 90",
    postalCode: "26-600",
    city: "Radom",
    region: "mazowieckie",
    country: "PL",
  },
  geo: { latitude: 51.37387, longitude: 21.124328 },

  email: "fizjo.medica@wp.pl",
  phones: {
    mobile: { label: "511 997 051", href: "tel:+48511997051", e164: "+48511997051", name: "Rejestracja – komórka" },
    landline: { label: "48 389 31 75", href: "tel:+48483893175", e164: "+48483893175", name: "Rejestracja – stacjonarny" },
  },

  hours: {
    short: "pon–pt 7:00–18:00",
    rows: [
      { label: "Poniedziałek – piątek", value: "7:00 – 18:00", open: true },
      { label: "Sobota – niedziela", value: "nieczynne", open: false },
    ],
    schema: {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "18:00",
    },
  },

  social: {
    facebook: {
      label: "Facebook",
      handle: "fizjomedica.radom",
      url: "https://www.facebook.com/fizjomedica.radom/",
    },
    instagram: {
      label: "Instagram",
      handle: "@centrum.medyczne.fizjomedica",
      url: "https://www.instagram.com/centrum.medyczne.fizjomedica/",
    },
  },

  maps: {
    embed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2490.5880191011365!2d21.124327815921287!3d51.37387002827832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47185c005803e4db%3A0xf90c488997916c5!2sCentrum%20Medyczne%20FizjoMedica!5e0!3m2!1spl!2spl!4v1622053451754!5m2!1spl!2spl",
    place: "https://maps.google.com/?cid=1121612398184699589",
    directions:
      "https://www.google.com/maps/dir/?api=1&destination=Centrum+Medyczne+FizjoMedica%2C+Wierzbicka+90%2C+26-600+Radom",
  },

  ogImage: { url: "/og/fizjomedica-og.jpg", width: 1200, height: 630, alt: "Centrum Medyczne FizjoMedica – fizjoterapia i rehabilitacja w Radomiu" },

  author: { name: "mgodlewskidev.pl", url: "https://mgodlewskidev.pl/" },
} as const;

export const socialLinks = [site.social.facebook, site.social.instagram];

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
