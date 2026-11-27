// Generuje zasoby marki z pliku FizjoMedica_logo.svg (katalog glowny projektu):
// warianty logo, emblemat, favicony, ikony aplikacji i obraz Open Graph.
// Wyniki sa czescia repozytorium - uruchom ponownie tylko po zmianie logo: npm run brand
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "FizjoMedica_logo.svg");
const BRAND = path.join(ROOT, "public", "brand");
const OG = path.join(ROOT, "public", "og");
// favicon.ico, icon.svg i apple-icon.png trafiaja do public/ (linki w nuxt.config.ts)
const APP = path.join(ROOT, "public");
for (const dir of [BRAND, OG, APP]) fs.mkdirSync(dir, { recursive: true });

const logo = fs.readFileSync(SOURCE, "utf8");
const pick = (re, what) => {
  const match = logo.match(re);
  if (!match) throw new Error(`Nie znaleziono w logo: ${what}`);
  return match[0];
};

const defs = pick(/<defs>[\s\S]*?<\/defs>/, "<defs>");
const figures = ["figure-blue", "figure-green", "figure-orange"]
  .map((id) => pick(new RegExp(`<g id="${id}">[\\s\\S]*?</g>`), id))
  .join("\n");
const emblem = logo.slice(logo.indexOf('<g id="emblem">'), logo.indexOf('<g id="wordmark">')).trim();
if (!emblem.startsWith('<g id="emblem">')) throw new Error("Nie znaleziono grupy emblem");

const recolor = (svg, id, color) => {
  const re = new RegExp(`(id="${id}"[^>]*fill=")[^"]+"`);
  if (!re.test(svg)) throw new Error(`Nie znaleziono elementu ${id}`);
  return svg.replace(re, `$1${color}"`);
};

const write = (file, data) => {
  fs.writeFileSync(file, data);
  console.log("  " + path.relative(ROOT, file));
};

console.log("Zasoby marki:");

// 1. Logo kolorowe (oryginal) i wariant na ciemne tlo
write(path.join(BRAND, "fizjomedica-logo.svg"), logo);
let inverse = recolor(logo, "centrum-medyczne", "#cfe6f4");
inverse = recolor(inverse, "fizjo", "#ffffff");
inverse = recolor(inverse, "medica", "#ff4b55");
write(path.join(BRAND, "fizjomedica-logo-inverse.svg"), inverse);

// 2. Emblemat (z napisem w okregu) i same postacie (do favicon i dekoracji)
const emblemSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="3.5 7.5 159 159" role="img" aria-label="Centrum Medyczne FizjoMedica">
${defs}
${emblem}
</svg>
`;
write(path.join(BRAND, "fizjomedica-emblem.svg"), emblemSvg);

const figuresSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="29 33 108 108" aria-hidden="true">
${defs}
${figures}
</svg>
`;
write(path.join(BRAND, "fizjomedica-figures.svg"), figuresSvg);

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="25 29 116 116">
${defs}
<circle cx="83" cy="87" r="57" fill="#ffffff"/>
${figures}
</svg>
`;
write(path.join(APP, "icon.svg"), iconSvg);

// 3. Rastry
const png = (svg, size) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toBuffer();
const onWhite = async (svg, size, scale) => {
  const inner = Math.round(size * scale);
  const art = await png(svg, inner);
  return sharp({ create: { width: size, height: size, channels: 4, background: "#ffffff" } })
    .composite([{ input: art, gravity: "center" }])
    .png()
    .toBuffer();
};

write(path.join(APP, "apple-icon.png"), await onWhite(figuresSvg, 180, 0.78));
write(path.join(BRAND, "icon-192.png"), await png(iconSvg, 192));
write(path.join(BRAND, "icon-512.png"), await png(iconSvg, 512));
write(path.join(BRAND, "icon-maskable-512.png"), await onWhite(figuresSvg, 512, 0.62));
write(path.join(BRAND, "fizjomedica-emblem-512.png"), await onWhite(emblemSvg, 512, 0.94));

// 4. favicon.ico (obrazy PNG w kontenerze ICO: 16, 32, 48 px)
const icoSizes = [16, 32, 48];
const icoImages = await Promise.all(icoSizes.map((s) => png(iconSvg, s)));
const header = Buffer.alloc(6 + 16 * icoSizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(icoSizes.length, 4);
let offset = header.length;
icoSizes.forEach((size, i) => {
  const entry = 6 + i * 16;
  header.writeUInt8(size, entry);
  header.writeUInt8(size, entry + 1);
  header.writeUInt8(0, entry + 2);
  header.writeUInt8(0, entry + 3);
  header.writeUInt16LE(1, entry + 4);
  header.writeUInt16LE(32, entry + 6);
  header.writeUInt32LE(icoImages[i].length, entry + 8);
  header.writeUInt32LE(offset, entry + 12);
  offset += icoImages[i].length;
});
write(path.join(APP, "favicon.ico"), Buffer.concat([header, ...icoImages]));

// 5. Obraz Open Graph 1200x630 (udostepnianie w social media)
const W = 1200;
const H = 630;
const photoBox = { left: 712, top: 48, width: 440, height: 534, radius: 36 };
const photo = await sharp(path.join(ROOT, "public/assets/img/gallery/centrum_medyczne_fizjomedica_radom_03.jpg"), { failOn: "none" })
  .resize(photoBox.width, photoBox.height, { fit: "cover", position: "centre" })
  .composite([
    {
      input: Buffer.from(
        `<svg width="${photoBox.width}" height="${photoBox.height}"><rect width="100%" height="100%" rx="${photoBox.radius}" ry="${photoBox.radius}"/></svg>`,
      ),
      blend: "dest-in",
    },
  ])
  .png()
  .toBuffer();
const logoPng = await sharp(Buffer.from(logo), { density: 400 }).resize({ width: 560 }).png().toBuffer();
const font = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif";
const overlay = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#e8f4fa"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <circle cx="${photoBox.left + photoBox.width / 2}" cy="${H / 2}" r="300" fill="none" stroke="#bcdbea" stroke-width="2"/>
  <circle cx="${photoBox.left + photoBox.width / 2}" cy="${H / 2}" r="250" fill="none" stroke="#d7eaf3" stroke-width="2"/>
  <rect x="${photoBox.left - 14}" y="${photoBox.top + 14}" width="${photoBox.width}" height="${photoBox.height}" rx="${photoBox.radius}" fill="#075a86" opacity="0.12"/>
  <text x="64" y="318" font-family="${font}" font-size="50" font-weight="700" fill="#062f48">Fizjoterapia i rehabilitacja</text>
  <text x="64" y="378" font-family="${font}" font-size="50" font-weight="700" fill="#062f48">w Radomiu</text>
  <text x="64" y="436" font-family="${font}" font-size="26" fill="#3f5668">ul. Wierzbicka 90 · pon–pt 7:00–18:00</text>
  <rect x="64" y="476" width="210" height="52" rx="26" fill="#075a86"/>
  <text x="169" y="510" text-anchor="middle" font-family="${font}" font-size="22" font-weight="700" fill="#ffffff">Umowa z NFZ</text>
  <rect x="290" y="476" width="352" height="52" rx="26" fill="#ffffff" stroke="#bcdbea" stroke-width="2"/>
  <text x="466" y="510" text-anchor="middle" font-family="${font}" font-size="22" font-weight="700" fill="#075a86">Bezpłatna konsultacja</text>
  <rect x="0" y="${H - 12}" width="${W / 3}" height="12" fill="#0aa3df"/>
  <rect x="${W / 3}" y="${H - 12}" width="${W / 3}" height="12" fill="#279542"/>
  <rect x="${(2 * W) / 3}" y="${H - 12}" width="${W / 3}" height="12" fill="#f19736"/>
</svg>`;
const og = await sharp(Buffer.from(overlay))
  .composite([
    { input: logoPng, left: 56, top: 64 },
    { input: photo, left: photoBox.left, top: photoBox.top },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toBuffer();
write(path.join(OG, "fizjomedica-og.jpg"), og);

console.log("Gotowe.");
