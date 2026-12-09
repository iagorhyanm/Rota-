import "server-only";
import type { PoolConnection } from "mysql2/promise";
import { execute, transaction } from "./db";
import { newId, token } from "./ids";

// Dados de exemplo (seção "Dados de exemplo" do PRODUTO.md). Valores em centavos.
// Entram só quando a pessoa toca em "Usar exemplos" na tela inicial vazia.

type C = { lat: number; lng: number };
const P: Record<string, C> = {
  "Marabá": { lat: -5.3686, lng: -49.1179 },
  "Belém": { lat: -1.4558, lng: -48.4902 },
  "Los Angeles": { lat: 34.0522, lng: -118.2437 },
  "Las Vegas": { lat: 36.1699, lng: -115.1398 },
  "Zion": { lat: 37.1889, lng: -112.9986 },
  "Bryce Canyon": { lat: 37.6283, lng: -112.1677 },
  "Grand Canyon": { lat: 36.0544, lng: -112.1401 },
  "Kingman": { lat: 35.1894, lng: -114.053 },
  "Nova York": { lat: 40.7128, lng: -74.006 },
  "Orlando": { lat: 28.5383, lng: -81.3792 },
  "Miami": { lat: 25.7617, lng: -80.1918 },
};

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

async function insertTrip(
  conn: PoolConnection,
  userId: string,
  userName: string,
  t: {
    title: string; card_title: string; destination: string; destination_region?: string; subtitle: string; event?: string;
    summary: string; header_note: string; group_label: string; kind: string; start_date: string; end_date: string;
    date_label?: string; estimated_cost: number; currency: string; saved: number; monthly_saving: number;
  },
) {
  const id = newId();
  await execute(
    `INSERT INTO trips (id, owner_id, title, card_title, destination, destination_region, subtitle, event, summary, header_note,
       group_label, kind, start_date, end_date, date_label, estimated_cost, currency, saved, monthly_saving, inbox_token)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
    [id, userId, t.title, t.card_title, t.destination, t.destination_region ?? null, t.subtitle, t.event ?? null, t.summary,
     t.header_note, t.group_label, t.kind, t.start_date, t.end_date, t.date_label ?? null, t.estimated_cost, t.currency,
     t.saved, t.monthly_saving, token(9)],
    conn,
  );
  const meId = newId();
  await execute(`INSERT INTO trip_members (id, trip_id, user_id, nickname, role, position) VALUES (?,?,?,?, 'organizer', 0)`,
    [meId, id, userId, userName.split(" ")[0] || "Eu"], conn);
  return { id, meId };
}

async function insertDays(
  conn: PoolConnection,
  tripId: string,
  start: string,
  rows: { n: number; from: string; to: string; limit?: number; drive?: number; km?: number; plan?: string; reminder?: string }[],
) {
  for (const r of rows) {
    const a = P[r.from], b = P[r.to];
    await execute(
      `INSERT INTO days (id, trip_id, number, date, origin, origin_lat, origin_lng, destination, dest_lat, dest_lng,
         drive_limit_minutes, drive_minutes, drive_km, plan, reminder) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [newId(), tripId, r.n, addDays(start, r.n - 1), r.from, a?.lat ?? null, a?.lng ?? null, r.to, b?.lat ?? null, b?.lng ?? null,
       r.limit ?? null, r.drive ?? null, r.km ?? null, r.plan ?? null, r.reminder ?? null],
      conn,
    );
  }
}

async function insertBookings(conn: PoolConnection, tripId: string, rows: [number | null, string, string, string, string, string?][]) {
  for (const [day, type, title, note, status, code] of rows) {
    await execute(
      `INSERT INTO bookings (id, trip_id, day_number, type, title, note, code, status, source) VALUES (?,?,?,?,?,?,?,?,?)`,
      [newId(), tripId, day, type, title, note, code ?? null, status, status === "new" ? "email" : "manual"],
      conn,
    );
  }
}

async function insertMembers(conn: PoolConnection, tripId: string, names: string[]) {
  const ids: Record<string, string> = {};
  let pos = 1;
  for (const n of names) {
    const id = newId();
    ids[n] = id;
    await execute(`INSERT INTO trip_members (id, trip_id, nickname, position) VALUES (?,?,?,?)`, [id, tripId, n, pos++], conn);
  }
  return ids;
}

export async function seedExamples(user: { id: string; name: string }) {
  await transaction(async (conn) => {
    // ---- Belém: bate-volta com os pais ----
    const belem = await insertTrip(conn, user.id, user.name, {
      title: "Vocal Livre em Belém", card_title: "Belém", destination: "Belém", destination_region: "PA",
      subtitle: "Show do Vocal Livre", event: "Show do Vocal Livre", summary: "Bate-volta com os pais",
      header_note: "bate-volta de avião saindo de Marabá", group_label: "com os pais", kind: "day_trip",
      start_date: "2027-07-06", end_date: "2027-07-06", estimated_cost: 240000, currency: "BRL", saved: 150000, monthly_saving: 15000,
    });
    await insertDays(conn, belem.id, "2027-07-06", [
      { n: 1, from: "Marabá", to: "Belém", plan: "Voo de ida pela manhã.\nAlmoço em Belém.\nShow às 20h.", reminder: "Levar os documentos e os ingressos." },
    ]);
    await insertBookings(conn, belem.id, [
      [1, "ticket", "Ingressos do show", "Vocal Livre · 3 lugares", "confirmed"],
      [1, "flight", "Voo Marabá → Belém", "Ida pela manhã", "to_book"],
      [1, "flight", "Voo Belém → Marabá", "Volta depois do show", "to_book"],
    ]);
    await insertMembers(conn, belem.id, ["Pai", "Mãe"]);

    // ---- Oeste dos EUA: motorhome em família ----
    const oeste = await insertTrip(conn, user.id, user.name, {
      title: "Motorhome pelo Oeste", card_title: "Oeste EUA", destination: "Oeste dos EUA", subtitle: "Motorhome em família",
      summary: "10 dias saindo de LA", header_note: "10 dias · saída de Los Angeles", group_label: "a família toda",
      kind: "road_trip", start_date: "2027-09-06", end_date: "2027-09-15", date_label: "set 2027",
      estimated_cost: 1800000, currency: "USD", saved: 2900000, monthly_saving: 120000,
    });
    await insertDays(conn, oeste.id, "2027-09-06", [
      { n: 1, from: "Marabá", to: "Los Angeles", plan: "Voo cedo.\nChegada à noite em LA." },
      { n: 2, from: "Los Angeles", to: "Los Angeles", limit: 300, plan: "Retirar o motorhome às 10h.\nMercado e ajustes.\nDormir em LA." },
      { n: 3, from: "Los Angeles", to: "Las Vegas", limit: 300, km: 435, drive: 255 },
      { n: 4, from: "Las Vegas", to: "Zion", limit: 300, km: 255, drive: 160, plan: "Saída às 9h.\nAlmoço na estrada.\nChegada no camping às 15h.", reminder: "Levar casaco: à noite esfria." },
      { n: 5, from: "Zion", to: "Bryce Canyon", limit: 300, km: 140, drive: 110 },
      { n: 6, from: "Bryce Canyon", to: "Grand Canyon", limit: 300, km: 395, drive: 270 },
      { n: 7, from: "Grand Canyon", to: "Grand Canyon", limit: 300 },
      { n: 8, from: "Grand Canyon", to: "Kingman", limit: 300, km: 285, drive: 190 },
      { n: 9, from: "Kingman", to: "Los Angeles", limit: 300, km: 540, drive: 300 },
      { n: 10, from: "Los Angeles", to: "Marabá", plan: "Devolver o motorhome.\nVoo de volta." },
    ]);
    await insertBookings(conn, oeste.id, [
      [1, "flight", "Voo Marabá → Los Angeles", "código [CÓDIGO]", "confirmed", "[CÓDIGO]"],
      [2, "vehicle", "Retirada do motorhome", "lido do seu e-mail", "new"],
      [4, "camping", "Camping em Zion", "energia e água", "confirmed"],
      [6, "camping", "Camping no Grand Canyon", "vagas acabam rápido", "to_book"],
    ]);
    for (const [type, name, note, lat, lng] of [
      ["fuel", "Último posto por 120 km", "Abasteça em St. George", 37.0965, -113.5684],
      ["camping", "Camping reservado", "Check-in a partir das 14h", 37.2005, -112.9869],
      ["water", "Água e despejo", "Ponto a 2 km do camping", 37.1855, -112.9837],
    ] as const) {
      await execute(`INSERT INTO pois (id, trip_id, day_number, type, name, note, lat, lng) VALUES (?,?,4,?,?,?,?,?)`,
        [newId(), oeste.id, type, name, note, lat, lng], conn);
    }
    const fam = await insertMembers(conn, oeste.id, ["Pai", "Mãe", "Irmão", "Cunhada", "Sobrinho", "Sobrinha"]);
    const poll = newId();
    await execute(`INSERT INTO polls (id, trip_id, question, created_by) VALUES (?,?,?,?)`, [poll, oeste.id, "Onde parar na quinta?", oeste.meId], conn);
    const zion = newId(), bryce = newId();
    await execute(`INSERT INTO poll_options (id, poll_id, label, position) VALUES (?,?,?,0), (?,?,?,1)`, [zion, poll, "Zion", bryce, poll, "Bryce Canyon"], conn);
    for (const [who, opt] of [["Pai", zion], ["Mãe", zion], ["Irmão", zion], ["Cunhada", bryce], ["Sobrinho", bryce]]) {
      await execute(`INSERT INTO votes (poll_id, member_id, option_id) VALUES (?,?,?)`, [poll, fam[who], opt], conn);
    }
    // Divididos entre os adultos (eu, pai, mãe, irmão, cunhada).
    const adults = JSON.stringify([oeste.meId, fam["Pai"], fam["Mãe"], fam["Irmão"], fam["Cunhada"]]);
    for (const [payer, desc, amount] of [
      [fam["Pai"], "Gasolina", 64000], [oeste.meId, "Mercado", 38000], [fam["Irmão"], "Camping Zion", 42000],
    ] as const) {
      await execute(
        `INSERT INTO expenses (id, trip_id, payer_member_id, amount, currency, amount_brl, description, split_member_ids) VALUES (?,?,?,?, 'BRL', ?,?,?)`,
        [newId(), oeste.id, payer, amount, amount, desc, adults], conn,
      );
    }
    await execute(`INSERT INTO checklist_items (id, trip_id, text) VALUES (?,?,?), (?,?,?)`,
      [newId(), oeste.id, "Carteira de motorista internacional", newId(), oeste.id, "Seguro viagem para 7 pessoas"], conn);

    // ---- NY · Orlando · Miami ----
    const ny = await insertTrip(conn, user.id, user.name, {
      title: "Férias NY · Orlando · Miami", card_title: "NY · Orlando · Miami", destination: "Nova York",
      subtitle: "Férias de fim de ano", summary: "15 dias em 3 cidades", header_note: "15 dias", group_label: "férias",
      kind: "flight", start_date: "2027-10-25", end_date: "2027-11-08", estimated_cost: 1500000, currency: "USD", saved: 1200000, monthly_saving: 100000,
    });
    await insertDays(conn, ny.id, "2027-10-25", [
      { n: 1, from: "Marabá", to: "Nova York" },
      { n: 6, from: "Nova York", to: "Orlando" },
      { n: 12, from: "Orlando", to: "Miami" },
      { n: 15, from: "Miami", to: "Marabá" },
    ]);
    await insertBookings(conn, ny.id, [
      [1, "flight", "Voos Marabá → Nova York", "volta por Miami", "to_book"],
      [1, "lodging", "Hotel em Manhattan", "5 noites", "to_book"],
      [6, "ticket", "Parques de Orlando", "ingressos de 4 dias", "to_book"],
    ]);

    // ---- Lugares ----
    for (const [name, note, status, lat, lng, trip] of [
      ["Estados Unidos", "out 2026 · carro alugado", "been", 39.5, -98.35, null],
      ["Marabá", "casa", "been", P["Marabá"].lat, P["Marabá"].lng, null],
      ["Belém", "jul 2027 · show do Vocal Livre", "planned", P["Belém"].lat, P["Belém"].lng, belem.id],
      ["Oeste dos EUA", "set 2027 · motorhome", "planned", P["Zion"].lat, P["Zion"].lng, oeste.id],
      ["Nova York, Orlando e Miami", "out 2027 · férias", "planned", P["Nova York"].lat, P["Nova York"].lng, ny.id],
      ["Europa com neve", "algum inverno", "dream", 46.8, 8.23, null],
    ] as const) {
      await execute(`INSERT INTO places (id, user_id, name, note, status, lat, lng, trip_id) VALUES (?,?,?,?,?,?,?,?)`,
        [newId(), user.id, name, note, status, lat, lng, trip], conn);
    }
  });
}
