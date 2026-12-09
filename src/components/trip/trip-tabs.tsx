import { SegmentedControl } from "@/components/ui/segmented-control";

export type TripTab = "roteiro" | "reservas" | "grupo";

export function TripTabs({ tripId, active }: { tripId: string; active: TripTab }) {
  return (
    <SegmentedControl
      label="Seções da viagem"
      items={[
        { label: "Roteiro", href: `/viagem/${tripId}/roteiro`, active: active === "roteiro" },
        { label: "Reservas", href: `/viagem/${tripId}`, active: active === "reservas" },
        { label: "Grupo", href: `/viagem/${tripId}/grupo`, active: active === "grupo" },
      ]}
    />
  );
}
