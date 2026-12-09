import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";
import { BookingRow } from "@/components/trip/booking-row";
import { CopyField } from "@/components/trip/copy-field";
import { TripTabs } from "@/components/trip/trip-tabs";
import { DarkCard } from "@/components/ui/card";
import { IconCircle } from "@/components/ui/icon-circle";
import { ListCard } from "@/components/ui/list-row";
import { BackLink, PageHeader, Screen, SectionHeader } from "@/components/ui/page";
import { pendingLabel } from "@/lib/format";
import { getBookings, getTrip } from "@/lib/seed";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: getTrip(id)?.title ?? "Viagem" };
}

export default async function TripBookingsPage({ params }: PageProps<"/viagem/[id]">) {
  const { id } = await params;
  const trip = getTrip(id);
  if (!trip) notFound();

  const bookings = getBookings(trip.id);
  const pending = bookings.filter((b) => b.status === "to_book").length;

  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title={trip.title} subtitle={trip.headerSubtitle} />
      <TripTabs tripId={trip.id} active="reservas" />

      <DarkCard as="section" aria-labelledby="inbox-title" className="flex flex-col gap-2.5 p-[18px]">
        <div className="flex items-center gap-2.5">
          <IconCircle tone="glass" size={32}>
            <Mail size={18} strokeWidth={1.8} />
          </IconCircle>
          <h2 id="inbox-title" className="text-[15px] font-semibold">
            Caixa de reservas
          </h2>
        </div>
        <p className="text-[13px] leading-[19px] text-on-dark-muted">
          Encaminhe o e-mail de confirmação e o roteiro se monta sozinho.
        </p>
        {/* Na Fase 9 vira viagens+<id>@dominio, um por usuário. */}
        <CopyField value="viagens@rota.app" />
      </DarkCard>

      <SectionHeader title="Reservas" aside={`${bookings.length} · ${pendingLabel(pending)}`} />
      {bookings.length > 0 ? (
        <ListCard>
          {bookings.map((b) => (
            <BookingRow key={b.id} booking={b} />
          ))}
        </ListCard>
      ) : (
        <p className="text-sm text-muted">Nenhuma reserva ainda. Encaminhe um e-mail de confirmação.</p>
      )}
    </Screen>
  );
}
