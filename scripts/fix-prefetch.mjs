// Eksport Next.js zapisuje dane prefetchu jako __next.oferta/__PAGE__.txt,
// a klient pobiera je spod __next.oferta.__PAGE__.txt. Bez tego kroku hosting statyczny zwraca 404.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve("out");
let moved = 0;

function flatten(dir, prefix, target) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const from = path.join(dir, entry.name);
    if (entry.isDirectory()) flatten(from, `${prefix}.${entry.name}`, target);
    else {
      fs.renameSync(from, path.join(target, `${prefix}.${entry.name}`));
      moved++;
    }
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name === "_next" || entry.name === "assets" || entry.name === "_img") continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      flatten(full, entry.name, dir);
      fs.rmSync(full, { recursive: true });
    } else walk(full);
  }
}

walk(OUT);
console.log(`Prefetch: przeniesiono ${moved} plikow`);
