import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TripForm } from "@/components/trip/trip-form";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { requireTrip } from "@/server/repo";

export const metadata: Metadata = { title: "Editar viagem" };

export default async function EditTripPage({ params }: PageProps<"/viagem/[id]/editar">) {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  if (trip.my_role !== "organizer") notFound();
  return (
    <Screen>
      <BackLink href={`/viagem/${trip.id}`} />
      <PageHeader title="Editar viagem" subtitle={trip.title} />
      <TripForm trip={trip} />
    </Screen>
  );
}
