// Dane strukturalne schema.org (JSON-LD) - pomagaja Google zrozumiec, czym jest placowka,
// gdzie sie znajduje, kiedy jest otwarta i jakie uslugi swiadczy.
import type { FaqItem, PriceCategory, TeamMember } from "./content";
import { absoluteUrl, site, socialLinks } from "./site";
import { parsePrice, stripHtml } from "./utils";

// Znak "<" jest zamieniany, by tresc nie mogla zamknac znacznika <script>.
export const serializeJsonLd = (data: object | object[]) => JSON.stringify(data).replace(/</g, "\\u003c");

export const ORG_ID = `${site.url}/#organization`;
export const WEBSITE_ID = `${site.url}/#website`;

const services: { name: string; path: string }[] = [
  { name: "Kinezyterapia", path: "/oferta/#kinezyterapia" },
  { name: "Terapia manualna", path: "/oferta/#terapia-manualna" },
  { name: "Terapia czaszkowo-krzyżowa", path: "/oferta/#terapia-czaszkowo-krzyzowa-tck" },
  { name: "Fizykoterapia", path: "/oferta/#fizykoterapia" },
  { name: "Terapia falą uderzeniową", path: "/falauderzeniowa/" },
  { name: "TR-Therapy – terapia radiofalowa", path: "/trtherapy/" },
  { name: "Masaż leczniczy", path: "/oferta/#masaz-leczniczy" },
  { name: "Hydroterapia", path: "/oferta/#hydroterapia" },
  { name: "Rehabilitacja domowa", path: "/oferta/#rehabilitacja-domowa" },
  { name: "Fizjoterapia dzieci i niemowląt", path: "/cennik/#pediatria" },
  { name: "Fizjoterapia uroginekologiczna", path: "/cennik/#uroginekologia" },
];

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "Physiotherapy"],
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    alternateName: site.shortName,
    description: site.description,
    url: `${site.url}/`,
    logo: absoluteUrl("/brand/fizjomedica-emblem-512.png"),
    image: [
      absoluteUrl("/assets/img/gallery/centrum_medyczne_fizjomedica_radom_03.jpg"),
      absoluteUrl("/assets/img/gallery/centrum_medyczne_fizjomedica_radom_02.jpg"),
      absoluteUrl("/assets/img/gallery/centrum_medyczne_fizjomedica_radom_13.jpg"),
    ],
    telephone: site.phones.mobile.e164,
    email: site.email,
    foundingDate: String(site.foundingYear),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.streetAddress,
      postalCode: site.address.postalCode,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.latitude, longitude: site.geo.longitude },
    hasMap: site.maps.place,
    areaServed: { "@type": "City", name: site.address.city },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: site.hours.schema.days,
        opens: site.hours.schema.opens,
        closes: site.hours.schema.closes,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "Rejestracja",
        telephone: site.phones.mobile.e164,
        availableLanguage: "pl",
      },
      { "@type": "ContactPoint", contactType: "Rejestracja", telephone: site.phones.landline.e164, availableLanguage: "pl" },
    ],
    medicalSpecialty: "https://schema.org/Physiotherapy",
    availableService: services.map((s) => ({ "@type": "MedicalTherapy", name: s.name, url: absoluteUrl(s.path) })),
    sameAs: socialLinks.map((s) => s.url),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: `${site.url}/`,
    inLanguage: "pl-PL",
    publisher: { "@id": ORG_ID },
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function personJsonLd(member: TeamMember, path: string) {
  const firstHtml = member.blocks.find((b) => b.type === "html");
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      image: absoluteUrl(member.photo),
      url: absoluteUrl(path),
      knowsAbout: member.tags,
      description: firstHtml ? stripHtml(firstHtml.html).slice(0, 300) : undefined,
      worksFor: { "@id": ORG_ID },
    },
  };
}

export function medicalPageJsonLd({ path, name, description, therapy }: { path: string; name: string; description: string; therapy?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: absoluteUrl(path),
    name,
    description,
    inLanguage: "pl-PL",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...(therapy && { about: { "@type": "MedicalTherapy", name: therapy } }),
  };
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

// Cennik jako katalog uslug: tylko pozycje z jednoznaczna cena ("150,00 zł") lub bezplatne.
export function priceCatalogJsonLd(categories: PriceCategory[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `Cennik – ${site.name}`,
    url: absoluteUrl("/cennik/"),
    provider: { "@id": ORG_ID },
    itemListElement: categories.map((category) => ({
      "@type": "OfferCatalog",
      name: category.title,
      itemListElement: category.items.flatMap((item) => {
        const price = item.price === "bezpłatnie" ? 0 : parsePrice(item.price);
        if (price === null) return [];
        return [
          {
            "@type": "Offer",
            price: price.toFixed(2),
            priceCurrency: "PLN",
            itemOffered: { "@type": "Service", name: item.name },
          },
        ];
      }),
    })),
  };
}
