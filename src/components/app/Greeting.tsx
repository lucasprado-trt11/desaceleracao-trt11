'use client';

import { useSyncExternalStore } from 'react';
import { greeting } from '@/lib/appTabs';

const subscribe = () => () => {};

/** Saudação conforme o horário do aparelho. */
export function Greeting() {
  const text = useSyncExternalStore(subscribe, () => greeting(new Date().getHours()), () => 'Olá');
  return <span>{text}</span>;
}
