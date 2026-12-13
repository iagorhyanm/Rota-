import { getUser } from "@/lib/auth";
import { dailyInsight } from "@/lib/anel/agent";
import { appName, dayStr, lastSyncIso, profile, series, symptoms } from "@/lib/anel/store";
import { addDays, todayLocal } from "@/lib/anel/time";

export async function GET() {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const p = await profile(u.id);
  const ser = await series(u.id, 120);
  const ins = ser.length ? await dailyInsight(u.id).catch(() => null) : null;
  const sy = await symptoms(u.id, addDays(todayLocal(), -30));
  return Response.json({
    name: p.name, appName: await appName(u.id), lastSync: await lastSyncIso(u.id), today: todayLocal(),
    days: ser.map((d) => ({ ...d, hours: undefined, hrHours: d.hours.length })), insight: ins,
    symptoms: sy.map((s) => ({ day: dayStr(s.day), text: s.text })),
  });
}
