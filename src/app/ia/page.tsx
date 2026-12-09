import type { Metadata } from "next";
import Link from "next/link";
import { Caravan, MapPin, Plane } from "lucide-react";
import { AiChat } from "@/components/ia/ai-chat";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { Screen } from "@/components/ui/page";
import { SparkIcon } from "@/components/ui/spark-icon";
import { cn } from "@/lib/cn";
import { tripCardTitle } from "@/lib/trip-display";
import type { AiMessageView, AiProposal } from "@/lib/types";
import { requireUser } from "@/server/auth";
import { hasAi } from "@/server/claude";
import { query } from "@/server/db";
import { listTrips } from "@/server/repo";

export const metadata: Metadata = { title: "Rota IA" };

export default async function AiPage({ searchParams }: PageProps<"/ia">) {
  const user = await requireUser("/ia");
  const sp = await searchParams;
  const trips = await listTrips(user.id);
  const today = new Date().toISOString().slice(0, 10);
  const trip = trips.find((t) => t.id === sp.viagem) ?? trips.find((t) => t.end_date >= today && t.kind === "road_trip") ?? trips.find((t) => t.end_date >= today) ?? trips[0];

  const header = (
    <header className="flex items-center gap-2.5">
      <IconCircle tone="dark" size={44}>
        <SparkIcon size={20} />
      </IconCircle>
      <span className="flex flex-col">
        <h1 className="text-xl font-semibold tracking-[-0.02em]">Rota IA</h1>
        <span className="text-xs text-muted">Resolve e pensa junto com você</span>
      </span>
    </header>
  );

  if (!trip)
    return (
      <Screen gap="gap-3">
        {header}
        <Card className="flex flex-col gap-3 p-4">
          <p className="text-sm text-muted">Crie uma viagem e a Rota IA ajuda com roteiro, reservas e economia.</p>
          <ButtonLink href="/viagem/nova">Nova viagem</ButtonLink>
        </Card>
      </Screen>
    );

  const rows = await query<{ id: string; role: "user" | "assistant"; content: string; action_json: string | null; action_status: AiMessageView["action_status"] }>(
    `SELECT id, role, content, action_json, action_status FROM ai_messages WHERE user_id = ? AND trip_id = ? ORDER BY created_at DESC LIMIT 40`,
    [user.id, trip.id],
  );
  const messages: AiMessageView[] = rows.reverse().map((r) => ({
    id: r.id,
    role: r.role,
    content: r.content,
    proposal: r.action_json ? (JSON.parse(r.action_json) as AiProposal) : null,
    action_status: r.action_status,
  }));
  const suggestions =
    trip.kind === "road_trip"
      ? ["Vai chover em algum dia?", "Quanto guardar por mês?", "Onde dormir perto do Grand Canyon?", "Monte o checklist do motorhome"]
      : ["Quanto guardar por mês?", `Roteiro de 3 dias em ${trip.destination}`, "Traduz esta placa", "O que falta reservar?"];
  const Icon = trip.kind === "road_trip" ? Caravan : trip.kind === "flight" ? Plane : MapPin;

  return (
    <Screen gap="gap-3" className="pb-[calc(190px+env(safe-area-inset-bottom))]!">
      {header}
      <div className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5">
        {trips.map((t) =>
          t.id === trip.id ? (
            <span key={t.id} className="flex shrink-0 items-center gap-1.5 rounded-full bg-mint px-[11px] py-1.5 text-xs font-semibold text-primary">
              <Icon size={14} strokeWidth={1.8} aria-hidden />
              Olhando: {t.title}
            </span>
          ) : (
            <Link key={t.id} href={`/ia?viagem=${t.id}`} className={cn("flex shrink-0 items-center rounded-full border border-line bg-surface px-[11px] py-1.5 text-xs font-semibold text-muted")}>
              {tripCardTitle(t)}
            </Link>
          ),
        )}
      </div>
      <AiChat key={trip.id} tripId={trip.id} messages={messages} suggestions={suggestions} aiOn={hasAi()} />
    </Screen>
  );
}
