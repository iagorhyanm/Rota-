import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react";
import { query, queryOne } from "./db";
import { requireUser, type User } from "./auth";
import type {
  Booking,
  ChecklistItem,
  Day,
  Expense,
  Media,
  Member,
  Place,
  Poi,
  PollView,
  Trip,
} from "@/lib/types";

// ---------- viagens ----------

export type TripWithCounts = Trip & { pending: number; my_member_id: string; my_role: Member["role"] };

export async function listTrips(userId: string): Promise<TripWithCounts[]> {
  return query<TripWithCounts>(
    `SELECT t.*, m.id AS my_member_id, m.role AS my_role,
       (SELECT COUNT(*) FROM bookings b WHERE b.trip_id = t.id AND b.status = 'to_book')
       + (SELECT COUNT(*) FROM checklist_items c WHERE c.trip_id = t.id AND c.done = 0) AS pending
     FROM trips t JOIN trip_members m ON m.trip_id = t.id AND m.user_id = ?
     ORDER BY t.start_date ASC`,
    [userId],
  ).then((rows) => rows.map((r) => ({ ...r, pending: Number(r.pending) })));
}

export async function findTripForUser(tripId: string, userId: string) {
  return queryOne<TripWithCounts>(
    `SELECT t.*, m.id AS my_member_id, m.role AS my_role,
       (SELECT COUNT(*) FROM bookings b WHERE b.trip_id = t.id AND b.status = 'to_book')
       + (SELECT COUNT(*) FROM checklist_items c WHERE c.trip_id = t.id AND c.done = 0) AS pending
     FROM trips t JOIN trip_members m ON m.trip_id = t.id AND m.user_id = ?
     WHERE t.id = ?`,
    [userId, tripId],
  );
}

/** Página de viagem: exige sessão e que a pessoa seja do grupo; senão 404. */
export const requireTrip = cache(async (tripId: string): Promise<{ user: User; trip: TripWithCounts }> => {
  const user = await requireUser(`/viagem/${tripId}`);
  const trip = await findTripForUser(tripId, user.id);
  if (!trip) notFound();
  return { user, trip: { ...trip, pending: Number(trip.pending) } };
});

/** Para ações: mesma checagem, mas lança erro em vez de 404. */
export async function assertTripAccess(tripId: string, opts: { organizer?: boolean } = {}) {
  const user = await requireUser();
  const trip = await findTripForUser(tripId, user.id);
  if (!trip) throw new Error("Viagem não encontrada.");
  if (opts.organizer && trip.my_role !== "organizer") throw new Error("Só quem organiza a viagem pode fazer isso.");
  return { user, trip };
}

// ---------- roteiro ----------

export function getDays(tripId: string) {
  return query<Day>(`SELECT * FROM days WHERE trip_id = ? ORDER BY number`, [tripId]);
}

export function getDay(tripId: string, number: number) {
  return queryOne<Day & { route_geojson: string | null }>(`SELECT * FROM days WHERE trip_id = ? AND number = ?`, [tripId, number]);
}

export function getPois(tripId: string, dayNumber?: number) {
  return dayNumber === undefined
    ? query<Poi>(`SELECT * FROM pois WHERE trip_id = ? ORDER BY day_number, type`, [tripId])
    : query<Poi>(`SELECT * FROM pois WHERE trip_id = ? AND day_number = ? ORDER BY FIELD(type,'fuel','camping','water','attraction'), name`, [tripId, dayNumber]);
}

// ---------- reservas e checklist ----------

export function getBookings(tripId: string) {
  return query<Booking>(
    `SELECT * FROM bookings WHERE trip_id = ? ORDER BY COALESCE(day_number, 999), FIELD(status,'new','to_book','confirmed'), created_at`,
    [tripId],
  );
}

export function getChecklist(tripId: string) {
  return query<ChecklistItem>(`SELECT * FROM checklist_items WHERE trip_id = ? ORDER BY done, created_at`, [tripId]);
}

// ---------- grupo ----------

export function getMembers(tripId: string) {
  return query<Member & { user_name: string | null }>(
    `SELECT m.*, u.name AS user_name FROM trip_members m LEFT JOIN users u ON u.id = m.user_id
     WHERE m.trip_id = ? ORDER BY m.position, m.created_at`,
    [tripId],
  );
}

export async function getPolls(tripId: string, myMemberId: string): Promise<PollView[]> {
  const polls = await query<{ id: string; question: string; closed: number }>(
    `SELECT id, question, closed FROM polls WHERE trip_id = ? ORDER BY closed, created_at DESC`,
    [tripId],
  );
  if (polls.length === 0) return [];
  const ids = polls.map((p) => p.id);
  const options = await query<{ id: string; poll_id: string; label: string; votes: number }>(
    `SELECT o.id, o.poll_id, o.label, o.seed_votes + (SELECT COUNT(*) FROM votes v WHERE v.option_id = o.id) AS votes
     FROM poll_options o WHERE o.poll_id IN (?) ORDER BY o.position`,
    [ids],
  );
  const mine = await query<{ poll_id: string; option_id: string }>(
    `SELECT poll_id, option_id FROM votes WHERE member_id = ? AND poll_id IN (?)`,
    [myMemberId, ids],
  );
  const voters = await queryOne<{ n: number }>(`SELECT COUNT(*) AS n FROM trip_members WHERE trip_id = ?`, [tripId]);
  return polls.map((p) => ({
    id: p.id,
    question: p.question,
    closed: !!p.closed,
    voters: Number(voters?.n ?? 0),
    myVote: mine.find((m) => m.poll_id === p.id)?.option_id ?? null,
    options: options.filter((o) => o.poll_id === p.id).map((o) => ({ id: o.id, label: o.label, votes: Number(o.votes) })),
  }));
}

export function getExpenses(tripId: string) {
  return query<Expense>(`SELECT * FROM expenses WHERE trip_id = ? ORDER BY created_at DESC`, [tripId]);
}

export function getSettlements(tripId: string) {
  return query<{ id: string; from_member_id: string; to_member_id: string; amount: number; created_at: string }>(
    `SELECT * FROM settlements WHERE trip_id = ? ORDER BY created_at DESC`,
    [tripId],
  );
}

// ---------- lugares, mídia ----------

export function getPlaces(userId: string) {
  return query<Place>(`SELECT * FROM places WHERE user_id = ? ORDER BY FIELD(status,'been','planned','dream'), created_at`, [userId]);
}

export function getMedia(tripId: string) {
  return query<Media>(`SELECT * FROM media WHERE trip_id = ? ORDER BY COALESCE(taken_at, created_at)`, [tripId]);
}
