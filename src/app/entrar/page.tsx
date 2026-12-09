import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth/auth-form";
import { getUser } from "@/server/auth";

export const metadata: Metadata = { title: "Entrar" };

export default async function SignInPage({ searchParams }: PageProps<"/entrar">) {
  const sp = await searchParams;
  const next = typeof sp.next === "string" ? sp.next : "/";
  if (await getUser()) redirect(next);
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-6 px-5 py-12">
      <div className="flex flex-col gap-1.5">
        <span aria-hidden className="flex size-12 items-center justify-center rounded-2xl bg-primary text-xl font-bold text-mint">R</span>
        <h1 className="mt-3 text-[34px] leading-[38px] font-semibold tracking-[-0.03em]">Rota</h1>
        <p className="text-[15px] text-muted">Suas viagens, reservas e o grupo num lugar só.</p>
      </div>
      <AuthForm next={next} startWith={sp.modo === "criar" ? "signup" : "signin"} />
    </main>
  );
}
