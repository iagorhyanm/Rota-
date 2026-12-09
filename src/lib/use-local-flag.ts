"use client";

import { useCallback, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  window.addEventListener("storage", fn);
  return () => {
    listeners.delete(fn);
    window.removeEventListener("storage", fn);
  };
};

/** Liga/desliga salvo no aparelho (localStorage). No servidor vale false. */
export function useLocalFlag(key: string): [boolean, (v: boolean) => void] {
  const value = useSyncExternalStore(subscribe, () => localStorage.getItem(key) === "1", () => false);
  const set = useCallback(
    (v: boolean) => {
      localStorage.setItem(key, v ? "1" : "0");
      listeners.forEach((l) => l());
    },
    [key],
  );
  return [value, set];
}

const noop = () => () => {};
/** true depois de hidratar, quando o recurso existe no navegador. */
export function useBrowserSupports(check: () => boolean) {
  return useSyncExternalStore(noop, check, () => true);
}
