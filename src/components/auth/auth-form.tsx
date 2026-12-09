"use client";

import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FormMessage, Input } from "@/components/forms/fields";
import { cn } from "@/lib/cn";
import { signIn, signUp } from "@/server/actions/auth";

export function AuthForm({ next, startWith }: { next: string; startWith: "signin" | "signup" }) {
  const [mode, setMode] = useState(startWith);
  const [inState, inAction, inPending] = useActionState(signIn, undefined);
  const [upState, upAction, upPending] = useActionState(signUp, undefined);
  const signup = mode === "signup";

  return (
    <Card className="flex flex-col gap-4 p-4">
      <div className="flex gap-1 rounded-card bg-track p-1" role="tablist" aria-label="Entrar ou criar conta">
        {(["signin", "signup"] as const).map((m) => (
          <button
            key={m}
            type="button"
            role="tab"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={cn(
              "hit h-9 flex-1 rounded-[18px] text-[13px] font-semibold",
              mode === m ? "bg-surface text-ink shadow-seg" : "text-muted",
            )}
          >
            {m === "signin" ? "Entrar" : "Criar conta"}
          </button>
        ))}
      </div>
      <form action={signup ? upAction : inAction} className="flex flex-col gap-3" key={mode}>
        <input type="hidden" name="next" value={next} />
        {signup && (
          <Field label="Como quer ser chamado">
            <Input name="name" autoComplete="given-name" required maxLength={80} />
          </Field>
        )}
        <Field label="E-mail">
          <Input name="email" type="email" autoComplete="email" inputMode="email" required />
        </Field>
        <Field label="Senha" hint={signup ? "Pelo menos 8 caracteres." : undefined}>
          <Input name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} required minLength={signup ? 8 : 1} />
        </Field>
        <FormMessage state={signup ? upState : inState} />
        <Button type="submit" size="lg" disabled={signup ? upPending : inPending}>
          {signup ? (upPending ? "Criando…" : "Criar conta") : inPending ? "Entrando…" : "Entrar"}
        </Button>
      </form>
    </Card>
  );
}
