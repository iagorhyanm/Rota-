import type { Metadata } from "next";
import { AiTripCard } from "@/components/trip/ai-trip-card";
import { TripForm } from "@/components/trip/trip-form";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { requireUser } from "@/server/auth";
import { hasAi } from "@/server/claude";

export const metadata: Metadata = { title: "Nova viagem" };

export default async function NewTripPage() {
  await requireUser("/viagem/nova");
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title="Nova viagem" subtitle="Conte para a IA ou preencha você mesmo." />
      {hasAi() && <AiTripCard />}
      {hasAi() && <p className="pt-1 text-center text-xs font-semibold text-muted">ou preencha você mesmo</p>}
      <TripForm />
    </Screen>
  );
}
