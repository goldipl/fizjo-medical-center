// Szerokosci wersji WebP generowanych przez scripts/optimize-images.mjs.
export const IMAGE_WIDTHS = [480, 960, 1600];

export const isOptimizable = (src: string) => /^\/assets\/.+\.(jpe?g|png)$/i.test(src);

// /assets/img/x.jpg -> /_img/img/x.jpg-960.webp. Inne pliki (np. SVG) zwraca bez zmian.
export const imageUrl = (src: string, width: number) =>
  isOptimizable(src) ? `/_img/${src.replace(/^\/assets\//, "")}-${width}.webp` : src;

// Dobor szerokosci do srcset:
// - z atrybutem sizes - wszystkie wersje (deskryptory "w"); przy samych jednostkach vw
//   pomijane sa wersje mniejsze niz najmniejszy procent szerokosci ekranu,
// - z sama szerokoscia - wersja dla ekranow 1x i 2x (deskryptory "x").
export function imageWidths(width: number | undefined, sizes: string | undefined): { widths: number[]; kind: "w" | "x" } {
  if (sizes) {
    const percents = [...sizes.matchAll(/(^|\s)(1?\d?\d)vw/g)].map((m) => Number(m[2]));
    if (!percents.length) return { widths: IMAGE_WIDTHS, kind: "w" };
    const smallest = Math.min(...percents) / 100;
    return { widths: IMAGE_WIDTHS.filter((w) => w >= IMAGE_WIDTHS[0]! * smallest), kind: "w" };
  }
  if (!width) return { widths: IMAGE_WIDTHS, kind: "w" };
  const pick = (w: number) => IMAGE_WIDTHS.find((size) => size >= w) ?? IMAGE_WIDTHS.at(-1)!;
  return { widths: [...new Set([pick(width), pick(width * 2)])], kind: "x" };
}
