// Tipos do domínio. Seguem o "Modelo de dados" de rota-handoff/docs/PRODUTO.md.
// Na Fase 2 eles passam a espelhar as tabelas do Supabase.

export type TripKind = "flight" | "road_trip" | "day_trip";
export type Currency = "BRL" | "USD" | "EUR";

export type Trip = {
  id: string;
  title: string; // "Motorhome pelo Oeste"
  destination: string; // "Belém"
  destinationRegion?: string; // "PA" (parte apagada do título grande)
  cardTitle: string; // "Oeste EUA"
  cardSubtitle: string; // "Motorhome em família"
  event?: string; // "Show do Vocal Livre"
  summary: string; // "Bate-volta com os pais"
  headerSubtitle: string; // "set 2027 · 10 dias · saída de Los Angeles"
  groupSubtitle: string; // "a família toda"
  startDate: string; // ISO yyyy-mm-dd
  endDate: string;
  /** Exibição da data no cartão quando o dia exato ainda não importa ("set 2027"). */
  dateLabel?: string;
  kind: TripKind;
  estimatedCost: number; // centavos, na moeda da viagem
  currency: Currency;
  saved: number; // centavos, em BRL
};

export type Day = {
  tripId: string;
  number: number;
  date: string;
  origin: string;
  destination: string;
  driveLimitHours?: number;
  driveMinutes?: number;
};

export type BookingType = "flight" | "vehicle" | "lodging" | "camping" | "ticket" | "other";
export type BookingStatus = "confirmed" | "new" | "to_book";

export type Booking = {
  id: string;
  tripId: string;
  dayNumber?: number;
  type: BookingType;
  title: string;
  note: string;
  code?: string;
  status: BookingStatus;
  source: "email" | "manual";
};

export type PoiType = "fuel" | "camping" | "water" | "attraction";

export type Poi = {
  id: string;
  tripId: string;
  dayNumber: number;
  type: PoiType;
  name: string;
  note: string;
};

export type Member = {
  id: string;
  tripId: string;
  nickname: string; // "Pai"
  initials: string; // "Pai", "Irm"
  role: "organizer" | "participant";
  isMe?: boolean;
};

export type Poll = {
  id: string;
  tripId: string;
  question: string;
  eligibleVoters: number;
  options: { id: string; label: string; votes: number }[];
};

export type Expense = {
  id: string;
  tripId: string;
  description: string;
  payerId: string;
  amount: number; // centavos
  currency: Currency;
};

export type PlaceStatus = "been" | "planned" | "dream";

export type Place = {
  id: string;
  name: string;
  note: string;
  status: PlaceStatus;
  tripId?: string;
  /** Posição no mapa ilustrado da Fase 1 (px dentro de 350 × 230). */
  pin?: { x: number; y: number };
};

export type DiaryDay = {
  tripId: string;
  dayNumber: number;
  place: string;
  photos: number;
  videos: number;
  people: number;
  /** Cores de amostra no lugar das fotos até a Fase 7. */
  swatches: { color: string; video?: boolean }[];
};

export type EnglishScene = {
  id: string;
  label: string;
  prompt: string;
  said: string;
  better: string;
  tip: string;
};

export type AiAction = {
  kind: "swap_days";
  tripId: string;
  days: [number, number];
  preview: { label: string; value: string }[];
};

export type AiMessage =
  | { id: string; role: "user"; content: string }
  | {
      id: string;
      role: "assistant";
      content: string;
      action?: AiAction;
      caveat?: string;
    };
