import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DayForm, PoiEditor } from "@/components/trip/day-forms";
import { NavButtons } from "@/components/trip/nav-buttons";
import { BackLink, PageHeader, Screen, SectionHeader } from "@/components/ui/page";
import { formatDate, weekdayShort } from "@/lib/format";
import { getDay, getPois, requireTrip } from "@/server/repo";

export const metadata: Metadata = { title: "Editar dia" };

export default async function DayPage({ params }: PageProps<"/viagem/[id]/dia/[n]">) {
  const { id, n } = await params;
  const { trip } = await requireTrip(id);
  const day = await getDay(trip.id, Number(n));
  if (!day) notFound();
  const pois = await getPois(trip.id, day.number);
  const back = trip.kind === "road_trip" ? `/viagem/${trip.id}/roteiro?dia=${day.number}` : `/viagem/${trip.id}/roteiro`;
  return (
    <Screen>
      <BackLink href={back} />
      <PageHeader title={`Dia ${day.number}`} subtitle={`${weekdayShort(day.date)}, ${formatDate(day.date)} · ${trip.title}`} />
      {day.destination && <NavButtons day={day} />}
      <DayForm day={day} road={trip.kind === "road_trip"} />
      <SectionHeader title="Pontos do dia" aside="campings, água, atrações" />
      <PoiEditor tripId={trip.id} dayNumber={day.number} pois={pois} />
    </Screen>
  );
}
