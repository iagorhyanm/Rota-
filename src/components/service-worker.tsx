"use client";

import { useEffect } from "react";

/** Registra public/sw.js só em produção (no dev o cache atrapalha). */
export function ServiceWorker() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js").catch(() => {});
  }, []);
  return null;
}
