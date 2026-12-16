import { getUser } from "@/lib/auth";
import { lastVo2, listWorkouts, workoutHr } from "@/lib/anel/treinos";

// GET /api/treinos → lista de treinos + último VO2 máx + FC do último treino.
// GET /api/treinos?hr=<início ISO> → FC de um treino (para as zonas).
export async function GET(req: Request) {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  const hr = new URL(req.url).searchParams.get("hr");
  if (hr) {
    if (isNaN(Date.parse(hr))) return Response.json({ error: "data inválida" }, { status: 400 });
    return Response.json({ hr: await workoutHr(u.id, hr) });
  }
  const workouts = await listWorkouts(u.id);
  return Response.json({
    workouts, vo2: await lastVo2(u.id),
    lastHr: workouts.length ? await workoutHr(u.id, workouts[0].start).catch(() => []) : [],
  });
}
