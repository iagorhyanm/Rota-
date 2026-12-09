"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { SparkIcon } from "@/components/ui/spark-icon";
import { useRef, useState, useTransition } from "react";
import { GlassCard, Card } from "@/components/ui/card";
import { Button, ButtonLink } from "@/components/ui/button";
import { IconCircle } from "@/components/ui/icon-circle";
import { cn } from "@/lib/cn";
import { countdownLabel, daysUntil, pendingLabel } from "@/lib/format";
import { useNow } from "@/lib/use-now";
import { dismiss } from "@/server/actions/misc";

export type TripCardData = {
  id: string;
  title: string;
  subtitle: string;
  startDate: string;
  dateLabel: string;
  summary: string;
  pending: number;
  href: string;
};

/** "faltam 209 dias" — calculado no navegador. */
export function Countdown({ date }: { date: string }) {
  const now = useNow();
  const days = now ? daysUntil(date, now) : null;
  return (
    <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-white">
      {days === null ? "faltam …" : days > 1 ? `faltam ${days} dias` : countdownLabel(days)}
    </span>
  );
}

/** Cartões das viagens que deslizam para o lado (scroll-snap) com indicador de página. */
export function TripCarousel({ trips }: { trips: TripCardData[] }) {
  const now = useNow();
  const scroller = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  function onScroll() {
    const el = scroller.current;
    if (!el) return;
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 2;
    setIndex(atEnd ? trips.length - 1 : Math.round(el.scrollLeft / (228 + 12)));
  }

  return (
    <div className="flex flex-col gap-2.5">
      <div
        ref={scroller}
        onScroll={onScroll}
        className="no-scrollbar -mr-5 -mb-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pr-5 pb-8 motion-reduce:scroll-auto"
        aria-label="Suas viagens"
        role="list"
      >
        {trips.map((trip, i) => {
          const Wrapper = i === 0 ? GlassCard : Card;
          const days = now ? daysUntil(trip.startDate, now) : null;
          return (
            <div role="listitem" key={trip.id} className="snap-start">
              <Wrapper
                as={Link}
                href={trip.href}
                className={cn("flex w-[228px] shrink-0 flex-col gap-3.5 p-4 text-ink")}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <IconCircle tone="white" size={32}>
                      <MapPin size={20} strokeWidth={1.8} />
                    </IconCircle>
                    <span className="flex min-w-0 flex-col">
                      <span className="truncate text-[13px] font-semibold">{trip.title}</span>
                      <span className="line-clamp-2 text-[11px] text-muted">{trip.subtitle}</span>
                    </span>
                  </div>
                  <span className="rounded-full bg-surface px-[9px] py-1 text-[11px] font-semibold whitespace-nowrap text-primary">
                    {days === null ? "…" : countdownLabel(days, i === 0)}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[22px] font-semibold tracking-[-0.02em]">
                    {trip.dateLabel}
                  </span>
                  <span className="line-clamp-2 text-xs text-muted">
                    {[trip.summary, pendingLabel(trip.pending)].filter(Boolean).join(" · ")}
                  </span>
                </div>
              </Wrapper>
            </div>
          );
        })}
      </div>
      <div className="relative flex justify-center gap-[5px]" aria-hidden>
        {trips.map((t, i) => (
          <span
            key={t.id}
            className={cn(
              "h-[5px] rounded-[3px] transition-all duration-200 motion-reduce:transition-none",
              i === index ? "w-4 bg-primary" : "w-[5px] bg-dot-off",
            )}
          />
        ))}
      </div>
    </div>
  );
}

/** Cartão da Rota IA na tela inicial. "Depois" esconde o aviso. */
export function InsightCard({
  insightKey,
  text,
  when,
  href,
  cta,
}: {
  insightKey: string;
  text: string;
  when: string;
  href: string;
  cta: string;
}) {
  const [hidden, setHidden] = useState(false);
  const [, start] = useTransition();
  if (hidden) return null;
  return (
    <Card as="section" aria-label="Aviso da Rota IA" className="flex flex-col gap-3 p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <IconCircle tone="mint" size={28}>
            <SparkIcon size={20} />
          </IconCircle>
          <span className="text-xs font-semibold text-muted">Rota IA</span>
        </div>
        <span className="text-[11px] text-muted">{when}</span>
      </div>
      <p className="text-[15px] leading-[21px] font-medium">{text}</p>
      <div className="flex gap-2">
        <ButtonLink href={href}>{cta}</ButtonLink>
        <Button
          variant="secondary"
          onClick={() => {
            setHidden(true);
            start(() => dismiss(insightKey));
          }}
        >
          Depois
        </Button>
      </div>
    </Card>
  );
}
