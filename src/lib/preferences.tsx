'use client';

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { KEYS, useStored } from './storage';

export type A11yPrefs = {
  fontStep: number;
  contrast: boolean;
  dark: boolean;
  reduceMotion: boolean;
  mute: boolean;
};

export const DEFAULT_PREFS: A11yPrefs = { fontStep: 0, contrast: false, dark: false, reduceMotion: false, mute: true };

const Ctx = createContext<{ prefs: A11yPrefs; update: (patch: Partial<A11yPrefs>) => void }>({
  prefs: DEFAULT_PREFS,
  update: () => {},
});

/** Aplica as preferências ao <html>. Usado pelo provider e pelo script inicial (sem flash). */
export function applyPrefs(p: A11yPrefs, root: HTMLElement = document.documentElement) {
  const theme = p.contrast ? 'contraste' : p.dark ? 'dark' : '';
  if (theme) root.setAttribute('data-theme', theme);
  else root.removeAttribute('data-theme');
  if (p.reduceMotion) root.setAttribute('data-motion', 'reduced');
  else root.removeAttribute('data-motion');
  root.style.fontSize = `${100 + p.fontStep * 12.5}%`;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [stored, setStored] = useStored<A11yPrefs>(KEYS.prefs, DEFAULT_PREFS);
  const prefs = useMemo(() => ({ ...DEFAULT_PREFS, ...stored }), [stored]);

  useEffect(() => {
    applyPrefs(prefs);
  }, [prefs]);

  const value = useMemo(
    () => ({ prefs, update: (patch: Partial<A11yPrefs>) => setStored({ ...prefs, ...patch }) }),
    [prefs, setStored],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const usePreferences = () => useContext(Ctx);

/** Script inline que restaura as preferências antes da hidratação, evitando flash de tema. */
export const PREFS_BOOT_SCRIPT = `(function(){try{var p=JSON.parse(localStorage.getItem('${KEYS.prefs}')||'null');if(!p)return;var r=document.documentElement;var t=p.contrast?'contraste':(p.dark?'dark':'');if(t)r.setAttribute('data-theme',t);if(p.reduceMotion)r.setAttribute('data-motion','reduced');r.style.fontSize=(100+(p.fontStep||0)*12.5)+'%';}catch(e){}})();`;

export function prefersReducedMotion() {
  if (typeof document === 'undefined') return false;
  try {
    if (document.documentElement.getAttribute('data-motion') === 'reduced') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  } catch {
    return false;
  }
}

function subscribeMotion(cb: () => void) {
  const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  mq?.addEventListener?.('change', cb);
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-motion'] });
  return () => {
    mq?.removeEventListener?.('change', cb);
    obs.disconnect();
  };
}

/** Verdadeiro quando a pessoa pediu menos movimento (sistema ou botão do portal). */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, prefersReducedMotion, () => false);
}
