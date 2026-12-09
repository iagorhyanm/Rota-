// Divisão de gastos: saldo de cada pessoa e as transferências mínimas para acertar. Tudo em centavos de real.

export type ExpenseIn = { payer_member_id: string; amount_brl: number; split_member_ids: string | null };
export type SettlementIn = { from_member_id: string; to_member_id: string; amount: number };
export type Transfer = { from: string; to: string; amount: number };

export function balances(memberIds: string[], expenses: ExpenseIn[], settlements: SettlementIn[]) {
  const bal: Record<string, number> = Object.fromEntries(memberIds.map((id) => [id, 0]));
  for (const e of expenses) {
    let split: string[] = memberIds;
    if (e.split_member_ids) {
      try {
        const parsed = JSON.parse(e.split_member_ids) as string[];
        split = parsed.filter((id) => id in bal);
      } catch {}
    }
    if (split.length === 0) continue;
    const share = Math.floor(e.amount_brl / split.length);
    let rest = e.amount_brl - share * split.length; // centavos que sobram vão para os primeiros
    if (e.payer_member_id in bal) bal[e.payer_member_id] += e.amount_brl;
    for (const id of split) {
      bal[id] -= share + (rest > 0 ? 1 : 0);
      if (rest > 0) rest--;
    }
  }
  for (const s of settlements) {
    if (s.from_member_id in bal) bal[s.from_member_id] += s.amount;
    if (s.to_member_id in bal) bal[s.to_member_id] -= s.amount;
  }
  return bal;
}

/** Quem deve paga quem tem a receber, do maior para o menor (poucas transferências). */
export function transfers(bal: Record<string, number>): Transfer[] {
  const debt = Object.entries(bal).filter(([, v]) => v < 0).map(([id, v]) => ({ id, v: -v })).sort((a, b) => b.v - a.v);
  const cred = Object.entries(bal).filter(([, v]) => v > 0).map(([id, v]) => ({ id, v })).sort((a, b) => b.v - a.v);
  const out: Transfer[] = [];
  let i = 0, j = 0;
  while (i < debt.length && j < cred.length) {
    const amount = Math.min(debt[i].v, cred[j].v);
    if (amount > 0) out.push({ from: debt[i].id, to: cred[j].id, amount });
    debt[i].v -= amount;
    cred[j].v -= amount;
    if (debt[i].v === 0) i++;
    if (cred[j].v === 0) j++;
  }
  return out;
}
