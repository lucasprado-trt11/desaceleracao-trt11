'use client';

import { useCallback, useSyncExternalStore } from 'react';

/**
 * Armazenamento local (localStorage) com useSyncExternalStore.
 * Tudo fica apenas neste navegador; nada é enviado a servidores.
 */
const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function emit() {
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener('storage', cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', cb);
  };
}

export function readStored<T>(key: string, initial: T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    return initial;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value: T = initial;
  if (raw != null) {
    try {
      value = JSON.parse(raw) as T;
    } catch {
      value = initial;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

export function writeStored<T>(key: string, value: T | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento indisponível: a interface segue funcionando sem persistência */
  }
  cache.delete(key);
  emit();
}

export function useStored<T>(key: string, initial: T) {
  const value = useSyncExternalStore(
    subscribe,
    () => readStored(key, initial),
    () => initial,
  );
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = readStored(key, initial);
      writeStored(key, typeof next === 'function' ? (next as (p: T) => T)(prev) : next);
    },
    [key, initial],
  );
  const clear = useCallback(() => writeStored<T>(key, null), [key]);
  return [value, set, clear] as const;
}

export const KEYS = {
  prefs: 'dz:prefs',
  favorites: 'dz:favorites',
  bookings: 'dz:bookings',
  mapConsent: 'dz:mapconsent',
  welcome: 'dz:welcome',
  brainDump: 'dz:braindump',
  suggestions: 'dz:suggestions',
} as const;

/** Apaga todos os dados locais do portal. */
export function clearAllLocalData() {
  Object.values(KEYS).forEach((k) => writeStored(k, null));
}
