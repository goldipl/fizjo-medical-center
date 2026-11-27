import { serializeJsonLd } from "#shared/seo";

// Dane strukturalne schema.org (JSON-LD). Klucz odroznia skrypty, gdy na stronie jest ich kilka.
export function useJsonLd(key: string, data: object | object[]) {
  useHead({
    script: [{ key: `ld-${key}`, type: "application/ld+json", innerHTML: serializeJsonLd(data) }],
  });
}
