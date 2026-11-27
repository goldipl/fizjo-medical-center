import { pageMeta, TITLE_SUFFIX } from "#shared/content";
import { absoluteUrl } from "#shared/site";

// Tytul, opis, adres kanoniczny oraz Open Graph / Twitter Card podstrony.
// Teksty sa w content/meta.json, klucz = nazwa strony lub slug osoby z zespolu.
export function usePageSeo(key: string, path: string) {
  const entry = pageMeta(key);
  const title = key === "index" ? entry.title : `${entry.title} | ${TITLE_SUFFIX}`;
  const url = absoluteUrl(path);

  useHead({ title, link: [{ rel: "canonical", href: url }] });
  useSeoMeta({
    description: entry.description,
    ogTitle: title,
    ogDescription: entry.description,
    ogUrl: url,
    twitterTitle: title,
    twitterDescription: entry.description,
  });
}
