import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // As fotos já estão prontas e reduzidas em public/: servidas direto, sem passar
  // pelo otimizador de imagens da Vercel (que tem cota e falha em parte das fotos).
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
