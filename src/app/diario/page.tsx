import type { Metadata } from "next";
import { Cloud } from "lucide-react";
import { DiaryView } from "@/components/diario/diary-view";
import { GlassCard } from "@/components/ui/card";
import { Dot } from "@/components/ui/chip";
import { IconCircle } from "@/components/ui/icon-circle";
import { PageHeader, Screen } from "@/components/ui/page";
import { albumDemo, demoTodayByTrip, getDays, getDiaryDays, getTrip } from "@/lib/seed";

export const metadata: Metadata = { title: "Diário" };

// Fase 1: o diário mostra a viagem de motorhome, como na referência.
const TRIP_ID = "oeste-eua";

export default function DiaryPage() {
  const trip = getTrip(TRIP_ID)!;
  return (
    <Screen>
      <PageHeader title="Diário" subtitle={`${trip.title} · organizado por dia e lugar`} />

      <GlassCard className="flex items-center gap-3 px-3.5 py-3">
        <IconCircle tone="white" size={40} className="text-[#1D4ED8]!">
          <Cloud size={20} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex flex-1 flex-col gap-0.5">
          <span className="text-sm font-semibold">Álbum do iCloud</span>
          <span className="text-xs text-muted">
            “{albumDemo.name}” · {albumDemo.people} pessoas
          </span>
        </span>
        <span className="flex items-center gap-[5px] text-[11px] font-bold text-success-text">
          <Dot color="var(--success)" />
          Ao vivo
        </span>
      </GlassCard>

      <DiaryView
        days={getDiaryDays(TRIP_ID)}
        initialDay={demoTodayByTrip[TRIP_ID] ?? 1}
        totalDays={getDays(TRIP_ID).length}
      />
    </Screen>
  );
}
