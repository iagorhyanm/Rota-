import type { Metadata, Viewport } from "next";
import { FloatingNav } from "@/components/nav/floating-nav";
import { ServiceWorker } from "@/components/service-worker";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Rota", template: "%s · Rota" },
  description: "Suas viagens, reservas, roteiro, família, fotos e inglês num lugar só.",
  applicationName: "Rota",
  appleWebApp: { capable: true, title: "Rota", statusBarStyle: "default" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F2F2F7",
  width: "device-width",
  initialScale: 1,
  // Sem zoom automático ao tocar num campo (iPhone) e sem a tela "andar" para os lados.
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="font-sans">
        {/* No desktop: uma coluna de 430 px centralizada. */}
        <div className="bg-screen relative mx-auto min-h-dvh w-full max-w-[430px] overflow-x-clip">
          {children}
        </div>
        <FloatingNav />
        <ServiceWorker />
      </body>
    </html>
  );
}
