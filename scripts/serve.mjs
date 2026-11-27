// Podglad gotowej strony z katalogu .output/public - dziala jak hosting z public/.htaccess:
// index.html w katalogach, 404.html, kompresja gzip i podobne naglowki cache.
// Uzycie: npm run preview  (domyslnie http://localhost:3000, inny port: PORT=4000 npm run preview)
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve(".output/public");
const PORT = Number(process.env.PORT) || 3000;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".pdf": "application/pdf",
  ".doc": "application/msword",
};
const COMPRESSIBLE = new Set([".html", ".js", ".css", ".json", ".txt", ".xml", ".webmanifest", ".svg"]);

if (!fs.existsSync(ROOT)) {
  console.error("Brak katalogu .output/public - najpierw uruchom: npm run build");
  process.exit(1);
}

function cacheControl(pathname, ext) {
  // latest.json wskazuje aktualna wersje strony - musi byc zawsze swiezy; reszta plikow Nuxt ma hash w nazwie.
  if (pathname === "/_nuxt/builds/latest.json") return "public, max-age=0, must-revalidate";
  if (pathname.startsWith("/_nuxt/")) return "public, max-age=31536000, immutable";
  if ([".webp", ".jpg", ".jpeg", ".png", ".svg", ".ico", ".pdf"].includes(ext)) return "public, max-age=2592000";
  return "public, max-age=0, must-revalidate";
}

function send(req, res, status, file, pathname) {
  const ext = path.extname(file).toLowerCase();
  const headers = {
    "Content-Type": TYPES[ext] ?? "application/octet-stream",
    "Cache-Control": cacheControl(pathname, ext),
    "X-Content-Type-Options": "nosniff",
  };
  const gzip = COMPRESSIBLE.has(ext) && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "");
  if (gzip) {
    res.writeHead(status, { ...headers, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
    fs.createReadStream(file).pipe(zlib.createGzip()).pipe(res);
  } else {
    res.writeHead(status, headers);
    fs.createReadStream(file).pipe(res);
  }
}

http
  .createServer((req, res) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
    } catch {
      res.writeHead(400).end();
      return;
    }
    let file = path.join(ROOT, pathname);
    if (file !== ROOT && !file.startsWith(ROOT + path.sep)) {
      res.writeHead(403).end();
      return;
    }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!pathname.endsWith("/")) {
        res.writeHead(301, { Location: `${pathname}/` }).end();
        return;
      }
      file = path.join(file, "index.html");
    }
    if (fs.existsSync(file)) send(req, res, 200, file, pathname);
    else send(req, res, 404, path.join(ROOT, "404.html"), "/404.html");
  })
  .listen(PORT, () => console.log(`Podglad strony: http://localhost:${PORT}`));
