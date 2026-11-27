// Generuje wersje WebP zdjec z public/assets do public/_img (patrz src/lib/image-loader.ts).
// Pomija pliki, ktore juz istnieja i sa nowsze od oryginalu.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 960, 1600];
const SRC = path.resolve("public/assets");
const OUT = path.resolve("public/_img");
// Zdjecia z tych katalogow maja wtopione biale marginesy
const TRIM = [`${path.sep}gallery${path.sep}`, `${path.sep}doctors_img${path.sep}`];

// Czesc starych plikow JPEG ma niestandardowe naglowki, ktore przegladarki toleruja
const READ = { failOn: "none" };

const files = fs
  .readdirSync(SRC, { recursive: true })
  .map((f) => path.join(SRC, String(f)))
  .filter((f) => /\.(jpe?g|png)$/i.test(f));

let made = 0;
for (const file of files) {
  const rel = path.relative(SRC, file);
  const mtime = fs.statSync(file).mtimeMs;
  const missing = WIDTHS.filter((width) => {
    const target = path.join(OUT, `${rel}-${width}.webp`);
    return !fs.existsSync(target) || fs.statSync(target).mtimeMs < mtime;
  });
  if (!missing.length) continue;

  const input = TRIM.some((dir) => file.includes(dir))
    ? await sharp(file, READ).rotate().trim({ background: "#ffffff", threshold: 12 }).toBuffer()
    : file;
  for (const width of missing) {
    const target = path.join(OUT, `${rel}-${width}.webp`);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    await sharp(input, READ).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 78 }).toFile(target);
    made++;
  }
}
console.log(`Obrazy: ${files.length} plikow, wygenerowano ${made} wersji WebP`);
