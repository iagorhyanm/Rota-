"use server";

import * as z from "zod/v4";
import { requireUser } from "../auth";
import { aiErrorMessage, hasAi, structured } from "../claude";
import { execute } from "../db";
import { newId } from "../ids";
import { SCENES } from "@/lib/english";

const Feedback = z.object({
  correct: z.boolean().describe("true se a frase já está natural e correta para a situação"),
  better: z.string().describe("Versão mais natural em inglês americano, curta e falável"),
  tip: z.string().describe("Uma dica curta em português do Brasil (até 140 caracteres) explicando o principal ajuste"),
  grammar_topic: z.string().describe("Tópico em português, minúsculo: 'tempos verbais', 'perguntas', 'preposições', 'vocabulário', 'artigos' ou 'ordem das palavras'"),
});

export type EnglishResult = { said: string; better: string; tip: string; correct: boolean; topic: string } | { error: string };

export async function checkPhrase(sceneId: string, prompt: string, said: string): Promise<EnglishResult> {
  const user = await requireUser();
  const scene = SCENES.find((s) => s.id === sceneId);
  const text = said.trim().slice(0, 400);
  if (!scene || !scene.prompts.includes(prompt)) return { error: "Situação inválida." };
  if (text.length < 2) return { error: "Não ouvi nada. Tente de novo." };
  if (!hasAi()) return { error: "A correção usa a Rota IA, que ainda não foi ligada (falta a chave da Claude API)." };
  try {
    const fb = await structured({
      system:
        "Você é um professor de inglês paciente para um brasileiro adulto que vai viajar aos EUA. " +
        "Corrija a frase dita para a situação pedida. Prefira a forma natural que um nativo usaria, sem formalidade excessiva. " +
        "Se a frase já estiver boa, marque correct=true e repita-a em 'better' com ajustes mínimos. A dica vai em português do Brasil, direta.",
      content: `Situação (${scene.label}): ${prompt}\nA pessoa disse: "${text}"`,
      schema: Feedback,
    });
    await execute(
      `INSERT INTO english_attempts (id, user_id, situation, prompt, said, suggested, tip, grammar_topic, correct) VALUES (?,?,?,?,?,?,?,?,?)`,
      [newId(), user.id, scene.id, prompt, text, fb.better.slice(0, 1000), fb.tip.slice(0, 300), fb.grammar_topic.slice(0, 60), fb.correct ? 1 : 0],
    );
    return { said: text, better: fb.better, tip: fb.tip, correct: fb.correct, topic: fb.grammar_topic };
  } catch (e) {
    return { error: aiErrorMessage(e) };
  }
}

