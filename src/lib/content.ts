import type { Metadata } from "next";
import beautyJson from "@content/beauty.json";
import faqJson from "@content/faq.json";
import galleryJson from "@content/gallery.json";
import metaJson from "@content/meta.json";
import bodyShapingJson from "@content/modelowanie-sylwetki.json";
import offerJson from "@content/offer.json";
import pricingJson from "@content/pricing.json";
import teamJson from "@content/team.json";
import { site } from "./site";
import { formatPrice, slugify } from "./utils";

export type Img = { src: string; alt: string };

export type Block =
  | { type: "html"; html: string }
  | { type: "image"; src: string; alt: string }
  | { type: "gallery"; caption: string; images: Img[] }
  | { type: "video"; provider: "youtube"; id: string }
  | { type: "video"; provider: "facebook"; src: string };

export type Treatment = {
  title: string;
  blocks: Block[];
  prices: { group: string | null; label: string; price: string }[];
  video: string | null;
};

export type TreatmentPage = { title: string; images: Img[]; treatments: Treatment[] };

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  tags: string[];
  heading: string;
  blocks: Block[];
};

export type Physician = { name: string; role: string };
export type OfferCategory = { id: string; title: string; description: string };
export type OfferSection = { id: string; title: string; category: string; summary: string; blocks: Block[] };
export type PriceItem = { name: string; details: string[]; price: string };
export type PriceCategory = { id: string; title: string; items: PriceItem[] };
export type FaqItem = { question: string; answer: string };

// ---------- Zespol ----------
export const team = teamJson.team as TeamMember[];
export const physicians = teamJson.physicians as Physician[];
export const physiotherapists = team.filter((p) => /fizjoterapii/i.test(p.role));
export const reception = team.filter((p) => !/fizjoterapii/i.test(p.role));
export const findMember = (slug: string) => team.find((p) => p.slug === slug);

// ---------- Oferta i cennik ----------
export const offerCategories = offerJson.categories as OfferCategory[];
export const offerSections = offerJson.sections as OfferSection[];

export const priceCategories = pricingJson.categories as PriceCategory[];
export const documentationFees = { title: pricingJson.feesTitle, items: pricingJson.fees };
export const findPrice = (name: string) =>
  priceCategories.flatMap((c) => c.items).find((item) => item.name.toLowerCase() === name.toLowerCase())?.price;

// ---------- Zabiegi upiekszajace ----------
export const beauty = beautyJson;
export const bodyShaping = bodyShapingJson as TreatmentPage;

// Cena zabiegu z podstrony zabiegow upiekszajacych, np. "od 150zł" (gdy jest kilka wariantow).
export function treatmentPrice(page: TreatmentPage, titleStart: string) {
  const treatment = page.treatments.find((t) => t.title.toLowerCase().startsWith(titleStart.toLowerCase()));
  if (!treatment?.prices.length) return undefined;
  const first = formatPrice(treatment.prices[0].price);
  return treatment.prices.length > 1 ? `od ${first}` : first;
}

// ---------- Galeria ----------
export const galleryGroups = galleryJson.groups.map((group) => ({
  title: group.title,
  slug: slugify(group.title),
  images: group.images.map((src, i) => ({ src, alt: `${group.title} – ${site.name} w Radomiu, zdjęcie ${i + 1}` })),
}));
export const galleryGroupOf = (image: Img) => galleryGroups.find((g) => g.images.includes(image)) ?? galleryGroups[0];
export const galleryImages: Img[] = galleryGroups.flatMap((g) => g.images);
export const galleryFilm = galleryJson.film;
export const galleryImage = (n: number) =>
  galleryImages.find((img) => img.src.endsWith(`_${String(n).padStart(2, "0")}.jpg`)) ?? galleryImages[0];

// ---------- Pytania i odpowiedzi ----------
export const faq = faqJson as FaqItem[];

// ---------- Metadane SEO ----------
export const TITLE_SUFFIX = "FizjoMedica Radom";

const meta = metaJson as Record<string, { title: string; description: string }>;

// Tytuly i opisy podstron sa w content/meta.json, klucz = nazwa strony lub slug osoby.
export function pageMetadata(key: string, path: string): Metadata {
  const entry = meta[key];
  if (!entry) throw new Error(`Brak wpisu SEO w content/meta.json: "${key}"`);
  const isHome = key === "index";
  const fullTitle = isHome ? entry.title : `${entry.title} | ${TITLE_SUFFIX}`;
  return {
    title: isHome ? { absolute: entry.title } : entry.title,
    description: entry.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: site.locale,
      siteName: site.name,
      url: path,
      title: fullTitle,
      description: entry.description,
      images: [site.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: entry.description,
      images: [site.ogImage.url],
    },
  };
}

export const metaDescription = (key: string) => meta[key]?.description ?? site.description;
