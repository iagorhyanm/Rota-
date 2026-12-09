"use server";

import { refresh } from "next/cache";
import { requireUser } from "../auth";
import { execute } from "../db";
import { geocode } from "../geo";
import { newId } from "../ids";
import type { FormState } from "./auth";

const STATUSES = ["been", "planned", "dream"];

export async function addPlace(_: FormState, f: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = String(f.get("name") ?? "").trim().slice(0, 160);
  const status = String(f.get("status") ?? "dream");
  if (!name) return { error: "Diga o lugar." };
  if (!STATUSES.includes(status)) return { error: "Escolha se já foi, está planejado ou é sonho." };
  const g = await geocode(name);
  if (!g) return { error: "Não achei esse lugar no mapa. Tente com cidade e país." };
  await execute(`INSERT INTO places (id, user_id, name, note, status, lat, lng) VALUES (?,?,?,?,?,?,?)`,
    [newId(), user.id, name, String(f.get("note") ?? "").trim().slice(0, 200) || null, status, g.lat, g.lng]);
  refresh();
  return { ok: `${name} entrou no mapa.` };
}

export async function setPlaceStatus(id: string, status: string) {
  const user = await requireUser();
  if (!STATUSES.includes(status)) return;
  await execute(`UPDATE places SET status = ? WHERE id = ? AND user_id = ?`, [status, id, user.id]);
  refresh();
}

export async function deletePlace(id: string) {
  const user = await requireUser();
  await execute(`DELETE FROM places WHERE id = ? AND user_id = ?`, [id, user.id]);
  refresh();
}
