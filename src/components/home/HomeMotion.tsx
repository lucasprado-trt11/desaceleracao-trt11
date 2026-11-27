'use client';

import { useEffect } from 'react';
import { useReducedMotion } from '@/lib/preferences';

/**
 * Coreografia de rolagem do início: "rolar é avançar um capítulo".
 *  - [data-scene]  inclina a cena do hero até 6° seguindo o ponteiro;
 *  - [data-spread] define --p (0 a 1) conforme o bloco cruza a tela: as peças se espalham e se afastam;
 *  - [data-rise]   define --r (0 a 1): a folha de areia sobe até assentar.
 * Nada roda com "reduzir movimento" (sistema ou botão do portal); o conteúdo continua legível sem isso.
 */
export function HomeMotion() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = document.documentElement;
    const scene = document.querySelector<HTMLElement>('[data-scene]');
    const hero = scene?.closest('section');
    const finePointer = window.matchMedia?.('(pointer: fine)').matches;

    const onMove = (e: PointerEvent) => {
      if (!scene || !hero) return;
      const r = hero.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      scene.style.setProperty('--tilt-y', `${(nx * 6).toFixed(2)}deg`);
      scene.style.setProperty('--tilt-x', `${(-ny * 6).toFixed(2)}deg`);
    };

    let raf = 0;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      document.querySelectorAll<HTMLElement>('[data-spread]').forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--p', clamp((vh - r.top) / (vh + r.height)).toFixed(3));
      });
      document.querySelectorAll<HTMLElement>('[data-rise]').forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--r', clamp((vh - r.top) / (vh * 0.6)).toFixed(3));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    if (finePointer) hero?.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    root.setAttribute('data-choreo', 'on');
    return () => {
      hero?.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
      root.removeAttribute('data-choreo');
    };
  }, [reduced]);

  return null;
}
