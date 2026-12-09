import type { Metadata } from "next";
import Link from "next/link";
import { AlbumCard, DiaryView } from "@/components/diario/diary-view";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageHeader, Screen } from "@/components/ui/page";
import { cn } from "@/lib/cn";
import { tripCardTitle } from "@/lib/trip-display";
import { requireUser } from "@/server/auth";
import { query, queryOne } from "@/server/db";
import { getDays, getMedia, listTrips } from "@/server/repo";

export const metadata: Metadata = { title: "Diário" };

export default async function DiaryPage({ searchParams }: PageProps<"/diario">) {
  const user = await requireUser("/diario");
  const sp = await searchParams;
  const trips = await listTrips(user.id);
  if (trips.length === 0)
    return (
      <Screen>
        <PageHeader title="Diário" subtitle="Fotos e vídeos organizados por dia e lugar" />
        <Card className="flex flex-col gap-3 p-4">
          <p className="text-sm text-muted">Crie uma viagem para começar o diário.</p>
          <ButtonLink href="/viagem/nova">Nova viagem</ButtonLink>
        </Card>
      </Screen>
    );

  const today = new Date().toISOString().slice(0, 10);
  const trip =
    trips.find((t) => t.id === sp.viagem) ??
    trips.find((t) => t.start_date <= today && t.end_date >= today) ??
    trips.find((t) => t.kind === "road_trip" && t.end_date >= today) ??
    trips.find((t) => t.end_date >= today) ??
    trips[trips.length - 1];

  const [days, media, members] = await Promise.all([
    getDays(trip.id),
    getMedia(trip.id),
    query<{ user_id: string | null; nickname: string }>(`SELECT user_id, nickname FROM trip_members WHERE trip_id = ?`, [trip.id]),
  ]);
  const nameOf = (uid: string | null, caption: string | null, origin: string) =>
    origin === "icloud" ? caption : uid === user.id ? "Você" : members.find((m) => m.user_id === uid)?.nickname ?? null;
  const items = media.map((m) => ({
    id: m.id,
    kind: m.kind,
    day_number: m.day_number,
    taken_at: m.taken_at,
    duration_s: m.duration_s,
    file_name: m.file_name,
    author: nameOf(m.author_user_id, m.caption, m.origin),
    canDelete: m.author_user_id === user.id || trip.my_role === "organizer",
  }));
  const current = days.find((d) => d.date === today)?.number ?? [...days].reverse().find((d) => items.some((m) => m.day_number === d.number))?.number ?? days[0]?.number ?? 1;
  const albumOn = process.env.NEXT_PUBLIC_FEATURE_ICLOUD_ALBUM === "true" && !!trip.album_url;
  const albumMeta = albumOn ? await queryOne<{ v: string }>(`SELECT v FROM kv_cache WHERE k = ?`, [`album:${trip.id}`]) : null;
  const albumName = albumMeta ? (JSON.parse(albumMeta.v) as { name: string }).name : null;
  const albumPeople = new Set(media.filter((m) => m.origin === "icloud").map((m) => m.caption).filter(Boolean)).size;

  return (
    <Screen>
      <PageHeader title="Diário" subtitle={`${trip.title} · organizado por dia e lugar`} />
      {trips.length > 1 && (
        <nav aria-label="Viagens" className="no-scrollbar -mx-5 flex gap-1.5 overflow-x-auto px-5">
          {trips.map((t) => (
            <Link
              key={t.id}
              href={`/diario?viagem=${t.id}`}
              aria-current={t.id === trip.id ? "page" : undefined}
              className={cn("flex h-9 shrink-0 items-center rounded-[18px] border px-3.5 text-[13px] font-semibold", t.id === trip.id ? "border-primary bg-primary text-white" : "border-line bg-surface text-ink")}
            >
              {tripCardTitle(t)}
            </Link>
          ))}
        </nav>
      )}
      <AlbumCard tripId={trip.id} name={albumName} people={albumPeople} enabled={albumOn} />
      <DiaryView
        key={trip.id}
        tripId={trip.id}
        days={days.map((d) => ({ number: d.number, place: d.destination, date: d.date }))}
        media={items}
        initialDay={current}
      />
    </Screen>
  );
}
