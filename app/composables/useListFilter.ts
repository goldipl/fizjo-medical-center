import { normalizeText } from "#shared/utils";

// Wyszukiwarka w liscie (oferta, cennik): bez rozrozniania wielkosci liter i polskich znakow,
// np. "kregoslup" znajduje "kręgosłup". Teksty elementow przekazuj przez `searchable()`.
export function useListFilter() {
  const query = ref("");
  const needle = computed(() => normalizeText(query.value.trim()));
  const matches = (text: string) => !needle.value || text.includes(needle.value);
  return { query, matches };
}

export const searchable = (...parts: string[]) => normalizeText(parts.join(" ").replace(/\s+/g, " "));
