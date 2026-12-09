"use server";

import { refresh } from "next/cache";
import { requireUser } from "../auth";
import { execute } from "../db";

export async function dismiss(key: string) {
  const user = await requireUser();
  await execute(`INSERT IGNORE INTO dismissals (user_id, k) VALUES (?, ?)`, [user.id, key.slice(0, 120)]);
  refresh();
}
