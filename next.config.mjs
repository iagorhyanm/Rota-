// JS puro: o servidor de build da Hostinger não carrega o SWC nativo, então não compila next.config.ts.
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
  async headers() {
    return [
      { source: "/", headers: [{ key: "Cache-Control", value: "no-cache" }] },
      { source: "/index.html", headers: [{ key: "Cache-Control", value: "no-cache" }] },
      { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
};

export default nextConfig;
