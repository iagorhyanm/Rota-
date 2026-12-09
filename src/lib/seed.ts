// Dados de exemplo da Fase 1 (seção "Dados de exemplo" do PRODUTO.md).
// Valores em reais, códigos de reserva e textos da IA são EXEMPLOS.
// Na Fase 2 estes dados vão para o Supabase como seed e as telas passam a ler do banco.

import type {
  AiMessage,
  Booking,
  Day,
  DiaryDay,
  EnglishScene,
  Expense,
  Member,
  Place,
  Poi,
  Poll,
  Trip,
} from "./types";

export const me = { id: "u-iago", name: "Iago", initials: "I" };

export const trips: Trip[] = [
  {
    id: "belem",
    title: "Vocal Livre em Belém",
    destination: "Belém",
    destinationRegion: "PA",
    cardTitle: "Belém",
    cardSubtitle: "Show do Vocal Livre",
    event: "Show do Vocal Livre",
    summary: "Bate-volta com os pais",
    headerSubtitle: "6 jul 2027 · bate-volta de avião saindo de Marabá",
    groupSubtitle: "com os pais",
    startDate: "2027-07-06",
    endDate: "2027-07-06",
    kind: "day_trip",
    estimatedCost: 240000,
    currency: "BRL",
    saved: 150000,
  },
  {
    id: "oeste-eua",
    title: "Motorhome pelo Oeste",
    destination: "Oeste dos EUA",
    cardTitle: "Oeste EUA",
    cardSubtitle: "Motorhome em família",
    summary: "10 dias saindo de LA",
    headerSubtitle: "set 2027 · 10 dias · saída de Los Angeles",
    groupSubtitle: "a família toda",
    startDate: "2027-09-06",
    endDate: "2027-09-15",
    dateLabel: "set 2027",
    kind: "road_trip",
    estimatedCost: 1800000,
    currency: "USD",
    saved: 2900000,
  },
  {
    id: "ny-orlando-miami",
    title: "Férias NY · Orlando · Miami",
    destination: "Nova York",
    cardTitle: "NY · Orlando · Miami",
    cardSubtitle: "Férias de fim de ano",
    summary: "15 dias em 3 cidades",
    headerSubtitle: "25 out a 8 nov 2027 · 15 dias",
    groupSubtitle: "férias",
    startDate: "2027-10-25",
    endDate: "2027-11-08",
    kind: "flight",
    estimatedCost: 1500000,
    currency: "USD",
    saved: 1200000,
  },
];

export const days: Day[] = [
  { tripId: "belem", number: 1, date: "2027-07-06", origin: "Marabá", destination: "Belém" },

  { tripId: "oeste-eua", number: 1, date: "2027-09-06", origin: "Marabá", destination: "Los Angeles" },
  { tripId: "oeste-eua", number: 2, date: "2027-09-07", origin: "Los Angeles", destination: "Los Angeles", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 3, date: "2027-09-08", origin: "Los Angeles", destination: "Las Vegas", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 4, date: "2027-09-09", origin: "Las Vegas", destination: "Zion", driveLimitHours: 5, driveMinutes: 160 },
  { tripId: "oeste-eua", number: 5, date: "2027-09-10", origin: "Zion", destination: "Bryce Canyon", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 6, date: "2027-09-11", origin: "Bryce Canyon", destination: "Grand Canyon", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 7, date: "2027-09-12", origin: "Grand Canyon", destination: "Grand Canyon", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 8, date: "2027-09-13", origin: "Grand Canyon", destination: "Kingman", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 9, date: "2027-09-14", origin: "Kingman", destination: "Los Angeles", driveLimitHours: 5 },
  { tripId: "oeste-eua", number: 10, date: "2027-09-15", origin: "Los Angeles", destination: "Marabá" },

  { tripId: "ny-orlando-miami", number: 1, date: "2027-10-25", origin: "Marabá", destination: "Nova York" },
  { tripId: "ny-orlando-miami", number: 6, date: "2027-10-30", origin: "Nova York", destination: "Orlando" },
  { tripId: "ny-orlando-miami", number: 12, date: "2027-11-05", origin: "Orlando", destination: "Miami" },
  { tripId: "ny-orlando-miami", number: 15, date: "2027-11-08", origin: "Miami", destination: "Marabá" },
];

export const bookings: Booking[] = [
  { id: "b-belem-show", tripId: "belem", dayNumber: 1, type: "ticket", title: "Ingressos do show", note: "Vocal Livre · 3 lugares", status: "confirmed", source: "manual" },
  { id: "b-belem-ida", tripId: "belem", dayNumber: 1, type: "flight", title: "Voo Marabá → Belém", note: "Ida pela manhã", status: "to_book", source: "manual" },
  { id: "b-belem-volta", tripId: "belem", dayNumber: 1, type: "flight", title: "Voo Belém → Marabá", note: "Volta depois do show", status: "to_book", source: "manual" },

  { id: "b-oeste-voo", tripId: "oeste-eua", dayNumber: 1, type: "flight", title: "Voo Marabá → Los Angeles", note: "código [CÓDIGO]", code: "[CÓDIGO]", status: "confirmed", source: "manual" },
  { id: "b-oeste-rv", tripId: "oeste-eua", dayNumber: 2, type: "vehicle", title: "Retirada do motorhome", note: "lido do seu e-mail", status: "new", source: "email" },
  { id: "b-oeste-zion", tripId: "oeste-eua", dayNumber: 4, type: "camping", title: "Camping em Zion", note: "energia e água", status: "confirmed", source: "manual" },
  { id: "b-oeste-gc", tripId: "oeste-eua", dayNumber: 6, type: "camping", title: "Camping no Grand Canyon", note: "vagas acabam rápido", status: "to_book", source: "manual" },

  { id: "b-ny-voos", tripId: "ny-orlando-miami", dayNumber: 1, type: "flight", title: "Voos Marabá → Nova York", note: "volta por Miami", status: "to_book", source: "manual" },
  { id: "b-ny-hotel", tripId: "ny-orlando-miami", dayNumber: 1, type: "lodging", title: "Hotel em Manhattan", note: "5 noites", status: "to_book", source: "manual" },
  { id: "b-ny-parques", tripId: "ny-orlando-miami", dayNumber: 6, type: "ticket", title: "Parques de Orlando", note: "ingressos de 4 dias", status: "to_book", source: "manual" },
];

export const pois: Poi[] = [
  { id: "p-fuel", tripId: "oeste-eua", dayNumber: 4, type: "fuel", name: "Último posto por 120 km", note: "Abasteça em St. George" },
  { id: "p-camp", tripId: "oeste-eua", dayNumber: 4, type: "camping", name: "Camping reservado", note: "Check-in a partir das 14h" },
  { id: "p-water", tripId: "oeste-eua", dayNumber: 4, type: "water", name: "Água e despejo", note: "Ponto a 2 km do camping" },
];

export const members: Member[] = [
  { id: "m-eu", tripId: "oeste-eua", nickname: "Eu", initials: "Eu", role: "organizer", isMe: true },
  { id: "m-pai", tripId: "oeste-eua", nickname: "Pai", initials: "Pai", role: "participant" },
  { id: "m-mae", tripId: "oeste-eua", nickname: "Mãe", initials: "Mãe", role: "participant" },
  { id: "m-irmao", tripId: "oeste-eua", nickname: "Irmão", initials: "Irm", role: "participant" },
  { id: "m-cunhada", tripId: "oeste-eua", nickname: "Cunhada", initials: "Cun", role: "participant" },
  { id: "m-sob1", tripId: "oeste-eua", nickname: "Sobrinho", initials: "Sob", role: "participant" },
  { id: "m-sob2", tripId: "oeste-eua", nickname: "Sobrinha", initials: "Sob", role: "participant" },

  { id: "m-b-eu", tripId: "belem", nickname: "Eu", initials: "Eu", role: "organizer", isMe: true },
  { id: "m-b-pai", tripId: "belem", nickname: "Pai", initials: "Pai", role: "participant" },
  { id: "m-b-mae", tripId: "belem", nickname: "Mãe", initials: "Mãe", role: "participant" },

  { id: "m-n-eu", tripId: "ny-orlando-miami", nickname: "Eu", initials: "Eu", role: "organizer", isMe: true },
];

export const polls: Poll[] = [
  {
    id: "poll-quinta",
    tripId: "oeste-eua",
    question: "Onde parar na quinta?",
    eligibleVoters: 6,
    options: [
      { id: "zion", label: "Zion", votes: 3 },
      { id: "bryce", label: "Bryce Canyon", votes: 2 },
    ],
  },
];

export const expenses: Expense[] = [
  { id: "e-gas", tripId: "oeste-eua", description: "Gasolina", payerId: "m-pai", amount: 64000, currency: "BRL" },
  { id: "e-mercado", tripId: "oeste-eua", description: "Mercado", payerId: "m-eu", amount: 38000, currency: "BRL" },
  { id: "e-camping", tripId: "oeste-eua", description: "Camping Zion", payerId: "m-irmao", amount: 42000, currency: "BRL" },
];

/**
 * Saldo de exemplo da referência ("Você recebe R$ 95,00").
 * A conta real (quem pagou, como divide) entra na Fase 5.
 */
export const demoBalances: Record<string, number> = { "oeste-eua": 9500 };

/** Plano do dia para a "visão simples pros pais". */
export const simplePlans: Record<string, { dayNumber: number; lines: string[]; reminder: string }> = {
  "oeste-eua": {
    dayNumber: 4,
    lines: ["Saída às 9h.", "Almoço na estrada.", "Chegada no camping às 15h."],
    reminder: "Levar casaco: à noite esfria.",
  },
  belem: {
    dayNumber: 1,
    lines: ["Voo de ida pela manhã.", "Almoço em Belém.", "Show às 20h."],
    reminder: "Levar os documentos e os ingressos.",
  },
};

/**
 * Dia que a Fase 1 trata como "hoje" no modo motorhome (as telas de referência mostram o dia 4).
 * Na Fase 6 isso vem da data real e do GPS.
 */
export const demoTodayByTrip: Record<string, number> = { "oeste-eua": 4 };

export const places: Place[] = [
  { id: "pl-eua", name: "Estados Unidos", note: "out 2026 · carro alugado", status: "been", pin: { x: 96, y: 48 } },
  { id: "pl-belem", name: "Belém", note: "jul 2027 · show do Vocal Livre", status: "planned", tripId: "belem", pin: { x: 150, y: 126 } },
  { id: "pl-oeste", name: "Oeste dos EUA", note: "set 2027 · motorhome", status: "planned", tripId: "oeste-eua", pin: { x: 56, y: 58 } },
  { id: "pl-ny", name: "Nova York, Orlando e Miami", note: "out 2027 · férias", status: "planned", tripId: "ny-orlando-miami", pin: { x: 124, y: 42 } },
  { id: "pl-europa", name: "Europa com neve", note: "algum inverno", status: "dream", pin: { x: 238, y: 42 } },
];

/** Marcadores extras do mapa ilustrado (sem item na lista). */
export const extraPins: { status: Place["status"]; x: number; y: number; label?: string }[] = [
  { status: "planned", x: 112, y: 74 },
  { status: "been", x: 140, y: 134, label: "Marabá" },
];

export const diaryDays: DiaryDay[] = [
  { tripId: "oeste-eua", dayNumber: 1, place: "Los Angeles", photos: 22, videos: 3, people: 3, swatches: [{ color: "#8FA7B8" }, { color: "#D9BE93" }, { color: "#C8D6CF", video: true }] },
  { tripId: "oeste-eua", dayNumber: 2, place: "Los Angeles", photos: 31, videos: 5, people: 5, swatches: [{ color: "#B98463" }, { color: "#9DB39A", video: true }, { color: "#D9BE93" }, { color: "#8FA7B8" }] },
  { tripId: "oeste-eua", dayNumber: 3, place: "Las Vegas", photos: 40, videos: 9, people: 6, swatches: [{ color: "#C99A6E" }, { color: "#8FA7B8" }, { color: "#B98463", video: true }, { color: "#D9BE93" }, { color: "#9DB39A" }] },
  {
    tripId: "oeste-eua",
    dayNumber: 4,
    place: "Zion",
    photos: 48,
    videos: 12,
    people: 4,
    swatches: [
      { color: "#C99A6E" },
      { color: "#9DB39A", video: true },
      { color: "#D9BE93" },
      { color: "#8FA7B8" },
      { color: "#B98463", video: true },
      { color: "#C8D6CF" },
    ],
  },
  { tripId: "oeste-eua", dayNumber: 5, place: "Bryce Canyon", photos: 27, videos: 4, people: 3, swatches: [{ color: "#B98463" }, { color: "#D9BE93" }, { color: "#C99A6E", video: true }, { color: "#8FA7B8" }] },
];

export const albumDemo = { name: "Oeste 2027", people: 6 };

export const englishScenes: EnglishScene[] = [
  {
    id: "rv",
    label: "Motorhome",
    prompt: "Diga que você fez a reserva mês passado e veio retirar hoje.",
    said: "I make the reservation last month and I come to pick up today.",
    better: "I made a reservation last month, and I’m here to pick it up today.",
    tip: "Ação que já terminou pede passado simples: made, não make.",
  },
  {
    id: "food",
    label: "Restaurante",
    prompt: "Pergunte se o prato tem algo apimentado.",
    said: "This food have pepper?",
    better: "Is this dish spicy?",
    tip: "Pergunta com “to be”: o verbo vem antes, “Is this…”.",
  },
  {
    id: "hotel",
    label: "Hotel",
    prompt: "Diga que o ar-condicionado do quarto não está funcionando.",
    said: "The air conditioning no work.",
    better: "The air conditioning in my room isn’t working.",
    tip: "Algo acontecendo agora: present continuous, “isn’t working”.",
  },
  {
    id: "airport",
    label: "Aeroporto",
    prompt: "Diga que você já despachou a mala.",
    said: "I already dispatch my bag.",
    better: "I’ve already checked my bag.",
    tip: "“Already” combina com present perfect; despachar mala é “check”.",
  },
];

export const englishProgress = { topic: "tempos verbais", correct: 7, total: 10, tense: "passado" };

export const aiThread: { tripId: string; messages: AiMessage[]; suggestions: string[] } = {
  tripId: "oeste-eua",
  messages: [
    { id: "a1", role: "user", content: "Vai chover em Zion na quinta. O que a gente faz?" },
    {
      id: "a2",
      role: "assistant",
      content: "Dá pra trocar os dias 4 e 5: Bryce Canyon na quinta e Zion na sexta, quando a previsão melhora.",
      action: {
        kind: "swap_days",
        tripId: "oeste-eua",
        days: [4, 5],
        preview: [
          { label: "Qui · dia 4", value: "Bryce Canyon" },
          { label: "Sex · dia 5", value: "Zion" },
        ],
      },
      caveat: "Antes, confirme se o camping de Zion aceita mudar a data.",
    },
  ],
  suggestions: [
    "Quanto guardar por mês?",
    "Roteiro de 3 dias em NY",
    "Traduz esta placa",
    "Onde dormir perto do Grand Canyon?",
  ],
};

export const homeInsight = {
  text: "O dólar caiu esta semana. Comprando hoje, a meta das férias de outubro adianta.",
  when: "Agora",
};

// ---- consultas simples (na Fase 2 viram queries ao Supabase) ----

export function getTrip(id: string) {
  return trips.find((t) => t.id === id);
}

export function tripsByDate() {
  return [...trips].sort((a, b) => a.startDate.localeCompare(b.startDate));
}

export function getBookings(tripId: string) {
  return bookings.filter((b) => b.tripId === tripId);
}

export function pendingCount(tripId: string) {
  return getBookings(tripId).filter((b) => b.status === "to_book").length;
}

export function getDays(tripId: string) {
  return days.filter((d) => d.tripId === tripId).sort((a, b) => a.number - b.number);
}

export function getMembers(tripId: string) {
  return members.filter((m) => m.tripId === tripId);
}

export function getMember(id: string) {
  return members.find((m) => m.id === id);
}

export function getPoll(tripId: string) {
  return polls.find((p) => p.tripId === tripId);
}

export function getExpenses(tripId: string) {
  return expenses.filter((e) => e.tripId === tripId);
}

export function getPois(tripId: string, dayNumber: number) {
  return pois.filter((p) => p.tripId === tripId && p.dayNumber === dayNumber);
}

export function getDiaryDays(tripId: string) {
  return diaryDays.filter((d) => d.tripId === tripId);
}
