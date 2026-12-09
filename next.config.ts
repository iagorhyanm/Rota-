import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fotos e vídeos sobem por route handler (streaming); server actions recebem só fotos pequenas (Rota IA).
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  serverExternalPackages: ["mysql2"],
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
