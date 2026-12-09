import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type * as z from "zod/v4";

export const MODEL = process.env.ANTHROPIC_MODEL || "claude-opus-5-5";
/**
 * Se o modelo recusar, a API refaz o pedido no modelo de reserva recomendado, na mesma chamada.
 * O Haiku não tem reserva no servidor: nele o parâmetro não vai.
 */
export const FALLBACK: { betas?: ["server-side-fallback-2026-07-01"]; fallbacks?: "default" } = MODEL.includes("haiku")
  ? {}
  : { betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" };

export const hasAi = () => !!process.env.ANTHROPIC_API_KEY;

let client: Anthropic | null = null;
export function ai() {
  if (!hasAi()) throw new AiUnavailable();
  return (client ??= new Anthropic());
}

export class AiUnavailable extends Error {
  constructor(msg = "A Rota IA ainda não foi ligada: falta a chave ANTHROPIC_API_KEY no servidor.") {
    super(msg);
  }
}

/** Mensagem amigável para os erros da API. */
export function aiErrorMessage(e: unknown): string {
  if (e instanceof AiUnavailable) return e.message;
  if (e instanceof Anthropic.AuthenticationError) return "A chave da Claude API não foi aceita. Confira ANTHROPIC_API_KEY.";
  if (e instanceof Anthropic.RateLimitError) return "Muitos pedidos agora. Tente de novo em um minuto.";
  if (e instanceof Anthropic.BadRequestError) return "A IA não entendeu o pedido. Tente reformular.";
  if (e instanceof Anthropic.APIError) return "A IA está indisponível agora. Tente de novo daqui a pouco.";
  return "Algo deu errado ao falar com a IA.";
}

/** Extração/correção com saída estruturada (JSON validado pelo Zod). */
export async function structured<S extends z.ZodType>(opts: {
  system: string;
  content: Anthropic.Beta.Messages.BetaContentBlockParam[] | string;
  schema: S;
  effort?: "low" | "medium" | "high";
  maxTokens?: number;
}): Promise<z.infer<S>> {
  const res = await ai().beta.messages.parse({
    model: MODEL,
    max_tokens: opts.maxTokens ?? 4000,
    ...FALLBACK,
    system: opts.system,
    output_config: { effort: opts.effort ?? "low", format: betaZodOutputFormat(opts.schema) },
    messages: [{ role: "user", content: opts.content }],
  });
  if (res.stop_reason === "refusal") throw new Error("A IA não pôde responder a esse pedido.");
  if (res.stop_reason === "max_tokens" || res.parsed_output == null) throw new Error("A resposta da IA veio incompleta.");
  return res.parsed_output as z.infer<S>;
}
