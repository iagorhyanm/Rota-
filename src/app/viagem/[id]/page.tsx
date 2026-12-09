import type { Metadata } from "next";
import { Settings } from "lucide-react";
import Link from "next/link";
import { BookingRow } from "@/components/trip/booking-row";
import { InboxCard } from "@/components/trip/inbox-card";
import { ShareCard } from "@/components/trip/share-card";
import { AddBookingForm, Checklist } from "@/components/trip/trip-forms";
import { TripTabs } from "@/components/trip/trip-tabs";
import { ListCard } from "@/components/ui/list-row";
import { BackLink, PageHeader, Screen, SectionHeader } from "@/components/ui/page";
import { formatDate, pendingLabel } from "@/lib/format";
import { tripHeader } from "@/lib/trip-display";
import { hasAi } from "@/server/claude";
import { getBookings, getChecklist, getDays, requireTrip } from "@/server/repo";

export async function generateMetadata({ params }: PageProps<"/viagem/[id]">): Promise<Metadata> {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  return { title: trip.title };
}

function inboxAddress(token: string) {
  const domain = process.env.INBOX_EMAIL_DOMAIN;
  const user = process.env.INBOX_EMAIL_USER ?? "viagens";
  return domain ? `${user}+${token}@${domain}` : null;
}

export default async function TripBookingsPage({ params }: PageProps<"/viagem/[id]">) {
  const { id } = await params;
  const { trip } = await requireTrip(id);
  const [bookings, checklist, days] = await Promise.all([getBookings(trip.id), getChecklist(trip.id), getDays(trip.id)]);
  const pending = bookings.filter((b) => b.status === "to_book").length;

  return (
    <Screen>
      <div className="flex items-center justify-between">
        <BackLink href="/" />
        {trip.my_role === "organizer" && (
          <Link href={`/viagem/${trip.id}/editar`} aria-label="Editar viagem" className="flex size-11 items-center justify-center rounded-full border border-line bg-surface text-ink">
            <Settings size={20} strokeWidth={1.8} aria-hidden />
          </Link>
        )}
      </div>
      <PageHeader title={trip.title} subtitle={tripHeader(trip)} />
      <TripTabs tripId={trip.id} active="reservas" />

      <InboxCard tripId={trip.id} address={inboxAddress(trip.inbox_token)} aiOn={hasAi()} />

      <SectionHeader title="Reservas" aside={`${bookings.length} · ${pendingLabel(pending)}`} />
      {bookings.length > 0 ? (
        <ListCard>
          {bookings.map((b) => (
            <BookingRow key={b.id} booking={b} />
          ))}
        </ListCard>
      ) : (
        <p className="text-sm text-muted">Nenhuma reserva ainda. Cole um e-mail de confirmação ou adicione à mão.</p>
      )}
      <AddBookingForm tripId={trip.id} days={days.map((d) => ({ number: d.number, label: `Dia ${d.number} · ${formatDate(d.date)}` }))} />

      <SectionHeader title="Checklist" aside={checklist.length ? `${checklist.filter((c) => !c.done).length} a fazer` : undefined} />
      <Checklist tripId={trip.id} items={checklist} />
      <ShareCard tripId={trip.id} title={trip.title} token={trip.share_token} />
    </Screen>
  );
}
