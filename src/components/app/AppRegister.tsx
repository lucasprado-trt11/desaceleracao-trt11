'use client';

import { useEffect } from 'react';
import { withBase } from '@/lib/base';

/** Registra o service worker (cache offline do app) só em produção. */
export function AppRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production' || !('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register(withBase('/sw.js')).catch(() => {
      /* sem service worker o app continua funcionando online */
    });
  }, []);
  return null;
}
