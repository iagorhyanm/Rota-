import type { Metadata } from "next";
import { PlacesView } from "@/components/mapa/places-view";
import { PageHeader, Screen } from "@/components/ui/page";
import { requireUser } from "@/server/auth";
import { hasAi } from "@/server/claude";
import { fillCountries } from "@/server/places";
import { getPlaces } from "@/server/repo";

export const metadata: Metadata = { title: "Seus lugares" };

export default async function PlacesPage() {
  const user = await requireUser("/mapa");
  await fillCountries(user.id).catch(() => {});
  const places = await getPlaces(user.id);
  return (
    <Screen>
      <PageHeader title="Seus lugares" subtitle="Onde você já foi, o que está planejado e os sonhos" />
      <PlacesView places={places} aiOn={hasAi()} />
    </Screen>
  );
}
