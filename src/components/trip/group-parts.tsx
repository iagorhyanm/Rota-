"use client";

import { Plus, Share2, Trash2, UserPlus, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useOptimistic, useState, useTransition } from "react";
import { Field, FormMessage, Input, Select, TextArea } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { Card, DarkCard, GlassCard } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { ToggleRow } from "@/components/ui/toggle";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import { useLocalFlag } from "@/lib/use-local-flag";
import type { PollView } from "@/lib/types";
import { addExpense, addMember, closePoll, createInvite, createPoll, deleteExpense, removeMember, settle, vote } from "@/server/actions/group";

export type GroupMember = { id: string; nickname: string; hasAccount: boolean; isMe: boolean; role: "organizer" | "participant" };
export type ExpenseLine = { id: string; label: string; amount: string; mine: boolean };
export type TransferLine = { from: string; to: string; amount: number; fromName: string; toName: string };

/** Atualiza a tela a cada 8 s enquanto estiver visível (votos e gastos dos outros aparecem sozinhos). */
export function LiveRefresh({ seconds = 8 }: { seconds?: number }) {
  const router = useRouter();
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, seconds * 1000);
    return () => clearInterval(id);
  }, [router, seconds]);
  return null;
}

export function InvitePanel({ tripId, members, isOrganizer }: { tripId: string; members: GroupMember[]; isOrganizer: boolean }) {
  const [open, setOpen] = useState(false);
  const [link, setLink] = useState<string | null>(null);
  const [linkFor, setLinkFor] = useState<string>("");
  const [pending, start] = useTransition();
  const [state, action, adding] = useActionState(addMember, undefined);
  const [copied, setCopied] = useState(false);
  const unlinked = members.filter((m) => !m.hasAccount && !m.isMe);

  if (!isOrganizer) return null;
  const make = () =>
    start(async () => {
      const path = await createInvite(tripId, linkFor || null);
      setLink(`${window.location.origin}${path}`);
      setCopied(false);
    });

  return (
    <>
      <Button variant="outline" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Fechar" : "Convidar"}
      </Button>
      {open && (
        <Card className="order-last mt-1 flex w-full flex-col gap-3 p-4">
          <h2 className="text-sm font-semibold">Convidar para o grupo</h2>
          {unlinked.length > 0 && (
            <Field label="O link é para">
              <Select value={linkFor} onChange={(e) => { setLinkFor(e.target.value); setLink(null); }}>
                <option value="">Qualquer pessoa nova</option>
                {unlinked.map((m) => <option key={m.id} value={m.id}>{m.nickname} (assume esse lugar)</option>)}
              </Select>
            </Field>
          )}
          {link ? (
            <div className="flex flex-col gap-2">
              <p className="rounded-2xl bg-surface-soft p-3 text-xs break-all">{link}</p>
              <div className="flex gap-2">
                <Button block onClick={async () => { await navigator.clipboard.writeText(link).catch(() => {}); setCopied(true); }}>
                  <span aria-live="polite">{copied ? "Copiado" : "Copiar link"}</span>
                </Button>
                {typeof navigator !== "undefined" && "share" in navigator && (
                  <Button variant="secondary" block onClick={() => navigator.share({ title: "Convite para a viagem", url: link }).catch(() => {})}>
                    <Share2 size={16} strokeWidth={1.8} aria-hidden className="mr-1.5" /> Enviar
                  </Button>
                )}
              </div>
              <p className="text-[11px] text-muted">Vale por 14 dias. Quem abrir cria a conta e entra no grupo.</p>
            </div>
          ) : (
            <Button onClick={make} disabled={pending}>{pending ? "Gerando…" : "Gerar link de convite"}</Button>
          )}
          <form action={action} className="flex items-end gap-2 border-t border-line pt-3">
            <input type="hidden" name="trip_id" value={tripId} />
            <Field label="Ou adicione sem conta (ex.: Vó)">
              <Input name="nickname" maxLength={40} required />
            </Field>
            <Button type="submit" variant="secondary" size="lg" disabled={adding} aria-label="Adicionar pessoa">
              <UserPlus size={18} strokeWidth={1.8} aria-hidden />
            </Button>
          </form>
          <FormMessage state={state} />
          {unlinked.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {unlinked.map((m) => (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => start(async () => { try { await removeMember(tripId, m.id); } catch (e) { alert((e as Error).message); } })}
                    className="hit flex h-8 items-center gap-1 rounded-full bg-surface-soft px-3 text-xs font-semibold"
                    aria-label={`Remover ${m.nickname}`}
                  >
                    {m.nickname} <X size={12} strokeWidth={2} aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </>
  );
}

type Props = {
  tripId: string;
  isOrganizer: boolean;
  members: GroupMember[];
  polls: PollView[];
  expenses: ExpenseLine[];
  myBalance: number;
  myTransfers: TransferLine[];
  simplePlan?: { title: string; dayLabel: string; lines: string[]; reminder: string | null };
};

/** Corpo da tela de grupo: interruptor da visão simples, votações e divisão de gastos. */
export function GroupBody({ tripId, isOrganizer, members, polls, expenses, myBalance, myTransfers, simplePlan }: Props) {
  const [simple, toggle] = useLocalFlag(`rota:simple:${tripId}`);

  return (
    <>
      {simplePlan && (
        <ToggleRow title="Visão simples pros pais" description="Só o essencial do dia, letra grande" checked={simple} onChange={toggle} />
      )}

      {simple && simplePlan ? (
        <DarkCard as="section" aria-label="Plano do dia" className="flex flex-col gap-3.5 p-[22px]">
          <span className="self-start rounded-full bg-mint px-2.5 py-[5px] text-xs font-bold text-primary">{simplePlan.dayLabel}</span>
          <h2 className="text-[32px] leading-9 font-semibold tracking-[-0.02em]">{simplePlan.title}</h2>
          {simplePlan.lines.length > 0 && (
            <p className="text-xl leading-[30px]">
              {simplePlan.lines.map((l) => <span key={l} className="block">{l}</span>)}
            </p>
          )}
          {simplePlan.reminder && <p className="text-[15px] text-on-dark-muted">{simplePlan.reminder}</p>}
        </DarkCard>
      ) : (
        <div className="flex flex-col gap-3">
          {polls.map((p) => <PollCard key={p.id} tripId={tripId} poll={p} isOrganizer={isOrganizer} members={members} />)}
          <NewPoll tripId={tripId} />
          <ExpensesCard tripId={tripId} members={members} expenses={expenses} myBalance={myBalance} myTransfers={myTransfers} />
        </div>
      )}
    </>
  );
}

/** Votação: um voto por pessoa, resultado na hora (otimista) e confirmado pelo servidor. */
function PollCard({ tripId, poll, isOrganizer, members }: { tripId: string; poll: PollView; isOrganizer: boolean; members: GroupMember[] }) {
  const [, start] = useTransition();
  const [state, setOptimistic] = useOptimistic(poll, (cur, next: string | null) => ({
    ...cur,
    myVote: next,
    options: cur.options.map((o) => ({
      ...o,
      votes: o.votes - (cur.myVote === o.id ? 1 : 0) + (next === o.id ? 1 : 0),
    })),
  }));
  const proxies = isOrganizer ? members.filter((m) => !m.hasAccount && !m.isMe) : [];
  const [asMember, setAsMember] = useState("");
  const total = Math.max(state.voters, 1);
  const cast = (optionId: string | null) =>
    start(async () => {
      if (!asMember) setOptimistic(optionId);
      await vote(tripId, poll.id, optionId, asMember || undefined);
    });

  return (
    <GlassCard as="section" aria-labelledby={`${poll.id}-q`} className="flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 id={`${poll.id}-q`} className="text-sm font-semibold">{poll.question}</h2>
        <Chip tone="white">{poll.closed ? "Encerrada" : "Votação"}</Chip>
      </div>
      {state.options.map((o) => {
        const mine = !asMember && state.myVote === o.id;
        const pct = Math.round((o.votes / total) * 100);
        return (
          <button
            key={o.id}
            type="button"
            disabled={poll.closed}
            aria-pressed={mine}
            onClick={() => cast(mine ? null : o.id)}
            className={cn("flex w-full flex-col gap-2 rounded-2xl border-2 bg-surface px-3.5 py-3 text-left", mine ? "border-primary" : "border-transparent")}
          >
            <span className="flex justify-between text-[13px] font-semibold text-ink">
              <span>{o.label}{mine && " · seu voto"}</span>
              <span>{o.votes} {o.votes === 1 ? "voto" : "votos"}</span>
            </span>
            <span aria-hidden className="block h-1 rounded-sm bg-primary/10">
              <span className="block h-1 rounded-sm bg-primary transition-[width] duration-200 ease-out motion-reduce:transition-none" style={{ width: `${pct}%` }} />
            </span>
          </button>
        );
      })}
      {(proxies.length > 0 || isOrganizer) && !poll.closed && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {proxies.length > 0 && (
            <label className="flex items-center gap-2 text-xs text-muted">
              Votar como
              <select value={asMember} onChange={(e) => setAsMember(e.target.value)} className="h-9 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-ink">
                <option value="">eu</option>
                {proxies.map((m) => <option key={m.id} value={m.id}>{m.nickname}</option>)}
              </select>
            </label>
          )}
          {isOrganizer && (
            <button type="button" onClick={() => start(() => closePoll(tripId, poll.id))} className="ml-auto flex h-11 items-center rounded-full px-2 text-xs font-semibold text-muted">
              Encerrar
            </button>
          )}
        </div>
      )}
      {poll.closed && isOrganizer && (
        <button type="button" onClick={() => start(() => closePoll(tripId, poll.id, true))} className="flex h-11 items-center self-end text-xs font-semibold text-muted">
          Apagar votação
        </button>
      )}
    </GlassCard>
  );
}

function NewPoll({ tripId }: { tripId: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(createPoll, undefined);
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className="hit flex h-11 items-center justify-center gap-2 rounded-full border border-dashed border-line text-[13px] font-semibold text-muted">
        <Plus size={16} strokeWidth={1.8} aria-hidden /> Nova votação
      </button>
    );
  return (
    <Card as="form" action={action} className="flex flex-col gap-3 p-4">
      <input type="hidden" name="trip_id" value={tripId} />
      <Field label="Pergunta">
        <Input name="question" required maxLength={200} placeholder="Ex.: Onde jantar no sábado?" />
      </Field>
      <Field label="Opções (uma por linha)">
        <TextArea name="options" rows={3} required placeholder={"Opção 1\nOpção 2"} />
      </Field>
      <FormMessage state={state} />
      <div className="flex gap-2">
        <Button type="submit" block disabled={pending}>Criar</Button>
        <Button variant="secondary" block onClick={() => setOpen(false)}>Cancelar</Button>
      </div>
    </Card>
  );
}

function ExpensesCard({ tripId, members, expenses, myBalance, myTransfers }: { tripId: string; members: GroupMember[]; expenses: ExpenseLine[]; myBalance: number; myTransfers: TransferLine[] }) {
  const [adding, setAdding] = useState(false);
  const [state, action, pending] = useActionState(addExpense, undefined);
  const [busy, start] = useTransition();
  const me = members.find((m) => m.isMe);
  const balanceLabel = myBalance === 0 ? "Tudo certo com o grupo" : myBalance > 0 ? `Você recebe ${formatBRL(myBalance)}` : `Você deve ${formatBRL(-myBalance)}`;

  return (
    <Card as="section" aria-labelledby="expenses-title" className="flex flex-col gap-2.5 p-4">
      <div className="flex items-center justify-between">
        <h2 id="expenses-title" className="text-sm font-semibold">Divisão de gastos</h2>
        <button type="button" onClick={() => setAdding((a) => !a)} aria-expanded={adding} className="hit flex h-8 items-center gap-1 rounded-full bg-surface-soft px-3 text-xs font-semibold">
          <Plus size={14} strokeWidth={2} aria-hidden /> Gasto
        </button>
      </div>
      {adding && (
        <form action={action} className="flex flex-col gap-2.5 rounded-2xl bg-surface-soft p-3">
          <input type="hidden" name="trip_id" value={tripId} />
          <Field label="Com o quê">
            <Input name="description" required maxLength={160} placeholder="Ex.: Mercado" />
          </Field>
          <div className="flex gap-2">
            <Field label="Valor">
              <Input name="amount" inputMode="decimal" required placeholder="0,00" />
            </Field>
            <Field label="Moeda">
              <Select name="currency" defaultValue="BRL">
                <option value="BRL">R$</option>
                <option value="USD">US$</option>
                <option value="EUR">€</option>
              </Select>
            </Field>
          </div>
          <Field label="Quem pagou">
            <Select name="payer" defaultValue={me?.id}>
              {members.map((m) => <option key={m.id} value={m.id}>{m.isMe ? `${m.nickname} (você)` : m.nickname}</option>)}
            </Select>
          </Field>
          <fieldset className="flex flex-col gap-1.5">
            <legend className="mb-1.5 text-xs font-semibold text-muted">Divide entre</legend>
            <div className="flex flex-wrap gap-2">
              {members.map((m) => (
                <label key={m.id} className="flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3 text-xs font-semibold">
                  <input type="checkbox" name="split" value={m.id} defaultChecked className="size-4 accent-[var(--primary)]" />
                  {m.nickname}
                </label>
              ))}
            </div>
          </fieldset>
          <FormMessage state={state} />
          <Button type="submit" disabled={pending}>{pending ? "Lançando…" : "Lançar gasto"}</Button>
        </form>
      )}
      {expenses.length > 0 ? (
        <dl className="flex flex-col gap-2.5">
          {expenses.map((e) => (
            <div key={e.id} className="group flex items-center justify-between gap-2 text-[13px]">
              <dt className="text-muted">{e.label}</dt>
              <dd className="flex items-center gap-1 font-semibold">
                {e.amount}
                {e.mine && (
                  <button type="button" aria-label={`Apagar ${e.label}`} onClick={() => confirm("Apagar este gasto?") && start(() => deleteExpense(tripId, e.id))} className="flex size-8 items-center justify-center text-faint">
                    <Trash2 size={14} strokeWidth={1.8} aria-hidden />
                  </button>
                )}
              </dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-[13px] text-muted">Nenhum gasto ainda.</p>
      )}
      <div className="flex flex-col gap-2 border-t border-line pt-3">
        <div className="flex items-center justify-between">
          <span className={cn("text-sm font-semibold", myBalance >= 0 ? "text-success-text" : "text-warn-text")}>{balanceLabel}</span>
        </div>
        {myTransfers.map((t) => (
          <div key={`${t.from}-${t.to}`} className="flex items-center justify-between gap-2 text-[13px]">
            <span className="text-muted">{t.fromName} → {t.toName} · <b className="text-ink">{formatBRL(t.amount)}</b></span>
            <Button
              className="px-[18px]"
              disabled={busy}
              onClick={() => confirm(`Registrar que ${t.fromName} pagou ${formatBRL(t.amount)} para ${t.toName}?`) && start(() => settle(tripId, t.from, t.to, t.amount))}
            >
              Acertar
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
