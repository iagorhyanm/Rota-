import type { Metadata } from "next";
import { TripForm } from "@/components/trip/trip-form";
import { BackLink, PageHeader, Screen } from "@/components/ui/page";
import { requireUser } from "@/server/auth";

export const metadata: Metadata = { title: "Nova viagem" };

export default async function NewTripPage() {
  await requireUser("/viagem/nova");
  return (
    <Screen>
      <BackLink href="/" />
      <PageHeader title="Nova viagem" subtitle="Os dias do roteiro são criados a partir das datas." />
      <TripForm />
    </Screen>
  );
}
