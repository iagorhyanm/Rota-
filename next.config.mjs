// JS puro: o servidor de build da Hostinger não carrega o SWC nativo, então não compila next.config.ts.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // Fotos e vídeos sobem por route handler (streaming); server actions recebem só fotos pequenas (Rota IA).
  experimental: { serverActions: { bodySizeLimit: "4mb" } },
  serverExternalPackages: ["mysql2"],
};

export default nextConfig;
