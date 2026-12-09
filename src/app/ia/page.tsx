import type { Metadata } from "next";
import { Caravan } from "lucide-react";
import { SparkIcon } from "@/components/ui/spark-icon";
import { AiChat } from "@/components/ia/ai-chat";
import { IconCircle } from "@/components/ui/icon-circle";
import { Screen } from "@/components/ui/page";
import { aiThread, getTrip } from "@/lib/seed";

export const metadata: Metadata = { title: "Rota IA" };

export default function AiPage() {
  const trip = getTrip(aiThread.tripId)!;
  return (
    <Screen gap="gap-3" className="pb-[calc(190px+env(safe-area-inset-bottom))]!">
      <header className="flex items-center gap-2.5">
        <IconCircle tone="dark" size={44}>
          <SparkIcon size={20} />
        </IconCircle>
        <span className="flex flex-col">
          <h1 className="text-xl font-semibold tracking-[-0.02em]">Rota IA</h1>
          <span className="text-xs text-muted">Resolve e pensa junto com você</span>
        </span>
      </header>
      <span className="flex items-center gap-1.5 self-start rounded-full bg-mint px-[11px] py-1.5 text-xs font-semibold text-primary">
        <Caravan size={14} strokeWidth={1.8} aria-hidden />
        Olhando: {trip.title}
      </span>
      <AiChat messages={aiThread.messages} suggestions={aiThread.suggestions} />
    </Screen>
  );
}
