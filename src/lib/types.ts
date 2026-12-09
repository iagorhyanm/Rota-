// Tipos do domínio, iguais às tabelas do MySQL (src/server/schema.ts). Valores em centavos.

export type TripKind = "flight" | "road_trip" | "day_trip";
export type Currency = "BRL" | "USD" | "EUR";

export type Trip = {
  id: string;
  owner_id: string;
  title: string;
  card_title: string | null;
  destination: string;
  destination_region: string | null;
  subtitle: string | null;
  event: string | null;
  summary: string | null;
  header_note: string | null;
  group_label: string | null;
  kind: TripKind;
  start_date: string;
  end_date: string;
  date_label: string | null;
  estimated_cost: number;
  currency: Currency;
  saved: number;
  monthly_saving: number;
  fx_alert_pct: number;
  inbox_token: string;
  album_url: string | null;
  share_token: string | null;
};

export type Day = {
  id: string;
  trip_id: string;
  number: number;
  date: string;
  origin: string;
  origin_lat: number | null;
  origin_lng: number | null;
  destination: string;
  dest_lat: number | null;
  dest_lng: number | null;
  drive_limit_minutes: number | null;
  drive_minutes: number | null;
  drive_km: number | null;
  plan: string | null;
  reminder: string | null;
};

export type BookingType = "flight" | "vehicle" | "lodging" | "camping" | "ticket" | "other";
export type BookingStatus = "confirmed" | "new" | "to_book";

export type Booking = {
  id: string;
  trip_id: string;
  day_number: number | null;
  type: BookingType;
  title: string;
  note: string | null;
  code: string | null;
  starts_at: string | null;
  place: string | null;
  status: BookingStatus;
  source: "email" | "manual";
};

export type ChecklistItem = { id: string; trip_id: string; text: string; done: 0 | 1 };

export type PoiType = "fuel" | "camping" | "water" | "attraction";
export type Poi = {
  id: string;
  trip_id: string;
  day_number: number;
  type: PoiType;
  name: string;
  note: string | null;
  lat: number | null;
  lng: number | null;
  source: "manual" | "osm";
};

export type Member = {
  id: string;
  trip_id: string;
  user_id: string | null;
  nickname: string;
  role: "organizer" | "participant";
  position: number;
};

export type PollView = {
  id: string;
  question: string;
  closed: boolean;
  voters: number;
  myVote: string | null;
  options: { id: string; label: string; votes: number }[];
};

export type Expense = {
  id: string;
  trip_id: string;
  payer_member_id: string;
  amount: number;
  currency: Currency;
  amount_brl: number;
  description: string;
  split_member_ids: string | null;
  created_at: string;
};

export type PlaceStatus = "been" | "planned" | "dream";
export type Place = {
  id: string;
  name: string;
  note: string | null;
  lat: number | null;
  lng: number | null;
  status: PlaceStatus;
  trip_id: string | null;
  country: string | null;
  country_code: string | null;
};

export type Media = {
  id: string;
  trip_id: string;
  day_number: number | null;
  kind: "photo" | "video";
  file_name: string | null;
  thumb_name: string | null;
  remote_url: string | null;
  remote_thumb_url: string | null;
  width: number | null;
  height: number | null;
  duration_s: number | null;
  taken_at: string | null;
  lat: number | null;
  lng: number | null;
  origin: "upload" | "icloud";
  author_user_id: string | null;
  caption: string | null;
};

export type EnglishScene = { id: string; label: string; prompts: string[] };

/** Ações que a Rota IA pode PROPOR. Só são aplicadas quando a pessoa toca em "Aplicar". */
export type AiAction =
  | { kind: "swap_days"; trip_id: string; days: [number, number] }
  | {
      kind: "update_day";
      trip_id: string;
      day_number: number;
      changes: { origin?: string; destination?: string; plan?: string; drive_limit_hours?: number };
    }
  | {
      kind: "plan_days";
      trip_id: string;
      days: { day_number: number; origin?: string; destination?: string; plan?: string }[];
    }
  | { kind: "add_booking"; trip_id: string; booking: { title: string; type: BookingType; day_number?: number; note?: string } }
  | { kind: "add_checklist"; trip_id: string; items: string[] };

export type AiProposal = {
  action: AiAction;
  summary: string;
  preview: { label: string; value: string }[];
  caveat?: string;
};

export type AiMessageView = {
  id: string;
  role: "user" | "assistant";
  content: string;
  proposal: AiProposal | null;
  action_status: "proposed" | "applied" | "dismissed" | null;
};
