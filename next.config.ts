import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // NEXT_EXPORT=1 gera o site estático (pasta out/) para o Nginx da VPS
  ...(process.env.NEXT_EXPORT ? { output: "export" as const, trailingSlash: false } : {}),
  images: { qualities: [75, 90], ...(process.env.NEXT_EXPORT ? { unoptimized: true } : {}) },
  // PPR não funciona em exportação estática
  ...(process.env.NEXT_EXPORT ? {} : { cacheComponents: true, partialPrefetching: true }),
  turbopack: {
    rules: {
      "*.css": {
        // CSS Modules ficam de fora: com o "as", o arquivo perderia o .module e as classes viriam vazias
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
