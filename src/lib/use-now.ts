"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
let cached: Date | null = null;
const getNow = () => (cached ??= new Date());
const getServerNow = () => null;

/**
 * Data de hoje só no navegador. No HTML pré-renderizado vem `null`
 * (o Next 16 com Cache Components não deixa "congelar" a hora do build no HTML).
 */
export function useNow(): Date | null {
  return useSyncExternalStore(subscribe, getNow, getServerNow);
}
