import type { Metadata } from "next";
import { ButtonLink, Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { acceptInvite } from "@/server/actions/group";
import { getUser } from "@/server/auth";
import { queryOne } from "@/server/db";
import { migrate } from "@/server/schema";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Convite" };

export default async function InvitePage({ params }: PageProps<"/convite/[token]">) {
  const { token } = await params;
  await migrate();
  const inv = await queryOne<{ title: string; start_date: string; nickname: string | null; owner: string }>(
    `SELECT t.title, t.start_date, m.nickname, u.name AS owner FROM trip_invites i
     JOIN trips t ON t.id = i.trip_id JOIN users u ON u.id = t.owner_id
     LEFT JOIN trip_members m ON m.id = i.member_id
     WHERE i.token = ? AND i.expires_at > UTC_TIMESTAMP()`,
    [token],
  );
  const user = await getUser();
  const next = `/convite/${token}`;
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-5 px-5 py-12">
      {inv ? (
        <Card className="flex flex-col gap-3 p-5">
          <p className="text-xs font-semibold text-muted">Convite de {inv.owner.split(" ")[0]}</p>
          <h1 className="text-[28px] leading-8 font-semibold tracking-[-0.02em]">{inv.title}</h1>
          <p className="text-sm text-muted">
            {formatDate(inv.start_date)}
            {inv.nickname ? ` · você entra como ${inv.nickname}` : ""}
          </p>
          {user ? (
            <form action={acceptInvite.bind(null, token)}>
              <Button type="submit" size="lg" className="w-full">Entrar no grupo</Button>
            </form>
          ) : (
            <div className="flex gap-2">
              <ButtonLink href={`/entrar?modo=criar&next=${encodeURIComponent(next)}`} size="lg" block>Criar conta</ButtonLink>
              <ButtonLink href={`/entrar?next=${encodeURIComponent(next)}`} size="lg" variant="secondary" block>Já tenho conta</ButtonLink>
            </div>
          )}
        </Card>
      ) : (
        <Card className="flex flex-col gap-3 p-5">
          <h1 className="text-xl font-semibold">Convite expirado</h1>
          <p className="text-sm text-muted">Peça um link novo para quem organiza a viagem.</p>
          <ButtonLink href="/" variant="secondary">Ir para o início</ButtonLink>
        </Card>
      )}
    </main>
  );
}
