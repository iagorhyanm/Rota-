"use client";

import { useEffect, useRef, useState } from "react";
import { computeMissingRoutes } from "@/server/actions/trips";

/** Calcula em segundo plano as rotas dos dias que ainda não têm (OSRM + postos). */
export function RouteComputer({ tripId, missing }: { tripId: string; missing: number }) {
  const started = useRef(false);
  const [left, setLeft] = useState(missing);
  useEffect(() => {
    if (started.current || missing === 0) return;
    started.current = true;
    (async () => {
      let rest = missing;
      for (let i = 0; i < 6 && rest > 0; i++) {
        const before = rest;
        rest = await computeMissingRoutes(tripId).catch(() => 0);
        setLeft(rest);
        if (rest >= before) break;
      }
    })();
  }, [tripId, missing]);
  if (left === 0) return null;
  return (
    <p role="status" className="text-xs text-muted">
      Calculando rotas e postos… ({left} {left === 1 ? "trecho" : "trechos"})
    </p>
  );
}
