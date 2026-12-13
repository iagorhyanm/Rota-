import { getUser } from "@/lib/auth";
import { ingestLog } from "@/lib/anel/store";

// Últimos envios recebidos do Health Auto Export e a última medição de cada métrica.
export async function GET() {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  return Response.json(await ingestLog(u.id));
}
