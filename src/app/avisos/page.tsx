import type { Metadata } from "next";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { SparkIcon } from "@/components/ui/spark-icon";
import { requireUser } from "@/server/auth";
import { query } from "@/server/db";
import { homeInsights } from "@/server/insights";
import { listTrips } from "@/server/repo";

export const metadata: Metadata = { title: "Avisos" };

export default async function NoticesPage() {
  const user = await requireUser("/avisos");
  const trips = await listTrips(user.id);
  const [insights, fresh] = await Promise.all([
    homeInsights(user.id, trips),
    query<{ id: string; trip_id: string; title: string; trip_title: string }>(
      `SELECT b.id, b.trip_id, b.title, t.title AS trip_title FROM bookings b JOIN trips t ON t.id = b.trip_id
       JOIN trip_members m ON m.trip_id = t.id AND m.user_id = ? WHERE b.status = 'new' ORDER BY b.created_at DESC LIMIT 10`,
      [user.id],
    ),
  ]);
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title="Avisos" subtitle="O que pede atenção nas suas viagens" />
      {insights.length === 0 && fresh.length === 0 && (
        <Card className="flex items-center gap-3 p-4">
          <IconCircle tone="soft" size={36}><Bell size={18} strokeWidth={1.8} /></IconCircle>
          <span className="text-sm text-muted">Tudo em dia por aqui.</span>
        </Card>
      )}
      {insights.map((i) => (
        <Link key={i.key} href={i.href} className="block text-ink">
          <Card className="flex gap-3 p-4">
            <IconCircle tone="mint" size={28}><SparkIcon size={18} /></IconCircle>
            <span className="flex flex-col gap-1">
              <span className="text-[11px] text-muted">{i.when}</span>
              <span className="text-sm font-medium">{i.text}</span>
            </span>
          </Card>
        </Link>
      ))}
      {fresh.map((b) => (
        <Link key={b.id} href={`/viagem/${b.trip_id}`} className="block text-ink">
          <Card className="flex flex-col gap-1 p-4">
            <span className="text-[11px] text-muted">Lido do e-mail · {b.trip_title}</span>
            <span className="text-sm font-medium">{b.title} — confira e confirme</span>
          </Card>
        </Link>
      ))}
    </Screen>
  );
}
