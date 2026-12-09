import "server-only";
import { query } from "./db";

export async function englishProgress(userId: string) {
  const rows = await query<{ grammar_topic: string | null; correct: number }>(
    `SELECT grammar_topic, correct FROM english_attempts WHERE user_id = ? ORDER BY created_at DESC LIMIT 30`,
    [userId],
  );
  if (rows.length === 0) return null;
  // Foco = o tópico com mais erros recentes
  const misses: Record<string, number> = {};
  for (const r of rows) if (!r.correct && r.grammar_topic) misses[r.grammar_topic] = (misses[r.grammar_topic] ?? 0) + 1;
  const topic = Object.entries(misses).sort((a, b) => b[1] - a[1])[0]?.[0] ?? rows[0].grammar_topic ?? "frases do dia a dia";
  const last = rows.filter((r) => r.grammar_topic === topic).slice(0, 10);
  return { topic, correct: last.filter((r) => r.correct).length, total: last.length };
}
