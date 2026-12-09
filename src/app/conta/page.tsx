import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { signOut } from "@/server/actions/auth";
import { requireUser } from "@/server/auth";
import { hasAi } from "@/server/claude";

export const metadata: Metadata = { title: "Conta" };

export default async function AccountPage() {
  const user = await requireUser("/conta");
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title={user.name} subtitle={user.email} />
      <Card className="flex flex-col gap-2 p-4 text-[13px]">
        <div className="flex justify-between"><span className="text-muted">Rota IA</span><span className="font-semibold">{hasAi() ? "Ligada" : "Desligada (sem chave)"}</span></div>
        <div className="flex justify-between"><span className="text-muted">Mapa</span><span className="font-semibold">{process.env.NEXT_PUBLIC_MAPTILER_KEY ? "MapTiler" : "OpenFreeMap"}</span></div>
        <div className="flex justify-between"><span className="text-muted">Álbum do iCloud</span><span className="font-semibold">{process.env.NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM === "true" ? "Experimental ligado" : "Desligado"}</span></div>
      </Card>
      <form action={signOut}>
        <Button type="submit" variant="outline" size="lg" className="w-full">Sair</Button>
      </form>
    </Screen>
  );
}
