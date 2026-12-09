import { queryOne } from "@/server/db";
import { importEmail } from "@/server/inbox";
import { migrate } from "@/server/schema";

/**
 * Caixa de reservas por webhook: cada viagem tem um token.
 * Um serviço de e-mail de entrada (Cloudflare Email Routing, Mailgun, ImprovMX…) faz POST aqui com o e-mail.
 * Aceita JSON { subject, text, html } ou texto puro. Responde 202 com as reservas criadas.
 */
export async function POST(req: Request, ctx: RouteContext<"/api/inbox/[token]">) {
  const { token } = await ctx.params;
  await migrate();
  const trip = await queryOne<{ id: string }>(`SELECT id FROM trips WHERE inbox_token = ?`, [token]);
  if (!trip) return Response.json({ error: "not_found" }, { status: 404 });

  const type = req.headers.get("content-type") ?? "";
  let text = "";
  if (type.includes("application/json")) {
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const html = typeof body.html === "string" ? body.html.replace(/<style[\s\S]*?<\/style>|<[^>]+>/g, " ") : "";
    text = [body.subject, body.text || body.plain || body["body-plain"] || html].filter((x) => typeof x === "string").join("\n\n");
  } else if (type.includes("form")) {
    const f = await req.formData();
    text = [f.get("subject"), f.get("body-plain") ?? f.get("text") ?? f.get("plain")].filter(Boolean).join("\n\n");
  } else {
    text = await req.text();
  }
  if (text.length > 200_000) return Response.json({ error: "too_large" }, { status: 413 });
  if (text.trim().length < 20) return Response.json({ error: "empty" }, { status: 400 });
  try {
    const created = await importEmail(trip.id, text);
    return Response.json({ created }, { status: 202 });
  } catch (e) {
    return Response.json({ error: e instanceof Error ? e.message : "error" }, { status: 503 });
  }
}
