export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

// Polska odmiana liczebnikow: 1 fizjoterapeuta, 2 fizjoterapeutow... (forma "few" dla 2-4, poza 12-14).
export function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const last = n % 10;
  const lastTwo = n % 100;
  return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? few : many;
}

// "Gabinety masażu i SPA" -> "gabinety-masazu-i-spa" (kotwice w adresach).
export const slugify = (text: string) =>
  text
    .toLocaleLowerCase("pl")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ł/g, "l")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const stripHtml =(html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();

// Ujednolica zapis cen z plikow tresci: "200zł taping + 40zł" -> "200 zł taping + 40 zł".
export const formatPrice = (price: string) => price.replace(/(\d)\s*zł/g, "$1 zł");

// "10,00 zł" -> 10; zwraca null dla cen opisowych ("bezpłatnie", "1 x 50,00 zł", pakiety).
export function parsePrice(price: string): number | null {
  const match = price.trim().match(/^(\d+)(?:,(\d{2}))?\s*zł$/);
  return match ? Number(`${match[1]}.${match[2] ?? "00"}`) : null;
}
