import { getUser } from "@/lib/auth";
import { dailyInsight } from "@/lib/anel/agent";

// Gera de novo o insight do dia (botão "atualizar análise").
export async function POST() {
  const u = await getUser();
  if (!u) return Response.json({ error: "login" }, { status: 401 });
  return Response.json(await dailyInsight(u.id, true));
}
