// JS puro: o servidor de build da Hostinger não carrega o SWC nativo, então não compila next.config.ts.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  serverExternalPackages: ["mysql2", "web-push"],
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
  async headers() {
    const noCache = [{ key: "Cache-Control", value: "no-cache" }];
    return [
      { source: "/", headers: noCache },
      { source: "/index.html", headers: noCache },
      { source: "/sw.js", headers: noCache },
    ];
  },
};

export default nextConfig;
