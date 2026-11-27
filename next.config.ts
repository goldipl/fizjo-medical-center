import type { NextConfig } from "next";

// Statyczny eksport: gotowa strona trafia do out/ i dziala na zwyklym hostingu (Apache, bez Node.js).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // Te same szerokosci generuje scripts/optimize-images.mjs
    deviceSizes: [480, 960, 1600],
    imageSizes: [],
  },
};

export default nextConfig;
