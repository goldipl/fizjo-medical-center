// Mapuje /assets/img/x.jpg na wersje WebP generowane przez scripts/optimize-images.mjs.
// Inne pliki (np. SVG) zwraca bez zmian.
export default function imageLoader({ src, width }: { src: string; width: number }) {
  if (!/^\/assets\/.+\.(jpe?g|png)$/i.test(src)) return src;
  return `/_img/${src.replace(/^\/assets\//, "")}-${width}.webp`;
}
