"use client";

import { Caravan, Check, Clock, Hotel, Package, Plane, Tent, Ticket, Trash2, type LucideIcon } from "lucide-react";
import { useState, useTransition } from "react";
import { Chip, type ChipTone } from "@/components/ui/chip";
import { IconCircle, type IconTone } from "@/components/ui/icon-circle";
import { cn } from "@/lib/cn";
import type { Booking, BookingStatus, BookingType } from "@/lib/types";
import { deleteBooking, setBookingStatus } from "@/server/actions/trips";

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

/** Linha de reserva. Tocar abre as ações (confirmar, voltar para pendente, excluir). */
export function BookingRow({ booking }: { booking: Booking }) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const ui = statusUi[booking.status];
  // Pendente mostra relógio: o que importa é que o tempo está correndo.
  const Icon = booking.status === "to_book" ? Clock : typeIcons[booking.type];
  const subtitle = [booking.day_number ? `Dia ${booking.day_number}` : null, booking.note].filter(Boolean).join(" · ");
  const act = (fn: () => Promise<void>) => start(async () => { await fn(); setOpen(false); });

  return (
    <li className={cn("px-1 py-3", pending && "opacity-60")}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 text-left text-ink"
      >
        <IconCircle tone={ui.icon}>
          <Icon size={20} strokeWidth={1.8} />
        </IconCircle>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-sm font-semibold">{booking.title}</span>
          {subtitle && <span className="text-xs text-muted">{subtitle}</span>}
        </span>
        <Chip tone={ui.chip}>{ui.label}</Chip>
      </button>
      {open && (
        <div className="mt-3 flex flex-wrap gap-2 pl-14">
          {booking.code && <span className="w-full text-xs text-muted">Código: <b className="text-ink">{booking.code}</b></span>}
          {booking.status !== "confirmed" && (
            <button type="button" onClick={() => act(() => setBookingStatus(booking.trip_id, booking.id, "confirmed"))} className="hit flex h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-semibold text-white">
              <Check size={14} strokeWidth={2} aria-hidden /> Confirmar
            </button>
          )}
          {booking.status !== "to_book" && (
            <button type="button" onClick={() => act(() => setBookingStatus(booking.trip_id, booking.id, "to_book"))} className="hit h-9 rounded-full bg-surface-soft px-3.5 text-xs font-semibold text-ink">
              Marcar a reservar
            </button>
          )}
          <button
            type="button"
            onClick={() => confirm(`Excluir "${booking.title}"?`) && act(() => deleteBooking(booking.trip_id, booking.id))}
            className="hit flex h-9 items-center gap-1.5 rounded-full bg-surface-soft px-3.5 text-xs font-semibold text-warn-text"
          >
            <Trash2 size={14} strokeWidth={1.8} aria-hidden /> Excluir
          </button>
        </div>
      )}
    </li>
  );
}
