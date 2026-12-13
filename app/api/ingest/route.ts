import { dailyInsight } from "@/lib/anel/agent";
import { parsePayload } from "@/lib/anel/parse";
import { affectedRange, recompute, saveRaw, upsert, userByToken } from "@/lib/anel/store";

// Recebe os dados do Health Auto Export (automação REST API, formato JSON).
export async function POST(req: Request) {
  const auth = req.headers.get("authorization") ?? "";
  const token = auth.replace(/^Bearer\s+/i, "").trim() || (req.headers.get("x-ingest-token") ?? "").trim();
  const prof = await userByToken(token).catch(() => null);
  if (!prof) return Response.json({ ok: false, error: "token inválido" }, { status: 401 });

  const text = await req.text();
  if (text.length > 80 * 1024 * 1024) return Response.json({ ok: false, error: "arquivo grande demais" }, { status: 413 });
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return Response.json({ ok: false, error: "JSON inválido" }, { status: 400 });
  }
  await saveRaw(prof.user_id, text);
  const { samples, workouts, metricsSeen } = parsePayload(body);
  await upsert(prof.user_id, samples, workouts);
  const range = affectedRange(samples, workouts);
  if (range) await recompute(prof.user_id, range[0], range[1]);
  const ins = await dailyInsight(prof.user_id).catch((e) => (console.error("insight:", e), null));
  return Response.json({ ok: true, titulo: ins?.insight.titulo ?? "Dados recebidos", amostras: samples.length, treinos: workouts.length, metricas: metricsSeen.length, dias: range });
}
