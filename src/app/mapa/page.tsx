import type { Metadata } from "next";
import { PlacesView } from "@/components/mapa/places-view";
import { PageHeader, Screen } from "@/components/ui/page";
import { extraPins, places } from "@/lib/seed";

export const metadata: Metadata = { title: "Seus lugares" };

export default function PlacesPage() {
  return (
    <Screen>
      <PageHeader title="Seus lugares" subtitle="Onde você já foi, o que está planejado e os sonhos" />
      <PlacesView places={places} extraPins={extraPins} />
    </Screen>
  );
}
