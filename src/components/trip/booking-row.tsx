import { Caravan, Clock, Hotel, Package, Plane, Tent, Ticket, type LucideIcon } from "lucide-react";
import { Chip, type ChipTone } from "@/components/ui/chip";
import type { IconTone } from "@/components/ui/icon-circle";
import { ListRow } from "@/components/ui/list-row";
import type { Booking, BookingStatus, BookingType } from "@/lib/types";

const typeIcons: Record<BookingType, LucideIcon> = {
  flight: Plane,
  vehicle: Caravan,
  lodging: Hotel,
  camping: Tent,
  ticket: Ticket,
  other: Package,
};

const statusUi: Record<BookingStatus, { label: string; chip: ChipTone; icon: IconTone }> = {
  confirmed: { label: "Confirmado", chip: "success", icon: "soft" },
  new: { label: "Novo", chip: "new", icon: "mint" },
  to_book: { label: "Reservar", chip: "warn", icon: "warn" },
};

export function BookingRow({ booking }: { booking: Booking }) {
  const ui = statusUi[booking.status];
  // Pendente mostra relógio: o que importa é que o tempo está correndo.
  const Icon = booking.status === "to_book" ? Clock : typeIcons[booking.type];
  return (
    <ListRow
      icon={<Icon size={20} strokeWidth={1.8} />}
      iconTone={ui.icon}
      title={booking.title}
      subtitle={[booking.dayNumber ? `Dia ${booking.dayNumber}` : null, booking.note].filter(Boolean).join(" · ")}
      trailing={<Chip tone={ui.chip}>{ui.label}</Chip>}
    />
  );
}
