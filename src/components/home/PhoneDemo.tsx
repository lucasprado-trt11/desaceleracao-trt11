'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/lib/preferences';

const INHALE = 4000;
const CYCLE = 10000; // inspire 4 s, expire 6 s (Respiração 4–6)

type Mode = 'running' | 'paused' | 'ended';

/** Celular do capítulo 02: uma amostra funcional da Respiração 4–6, com Pausar/Retomar e Encerrar. */
export function PhoneDemo() {
  const reduced = useReducedMotion();
  const [mode, setMode] = useState<Mode>('running');
  const [elapsed, setElapsed] = useState(INHALE); // começa no topo da inspiração, como no canvas ("Expire")

  useEffect(() => {
    if (mode !== 'running') return;
    const id = window.setInterval(() => setElapsed((e) => (e + 100) % CYCLE), 100);
    return () => window.clearInterval(id);
  }, [mode]);

  const inhale = elapsed < INHALE;
  const scale = reduced ? 0.85 : inhale ? 0.7 + 0.3 * (elapsed / INHALE) : 1 - 0.3 * ((elapsed - INHALE) / (CYCLE - INHALE));
  const ended = mode === 'ended';
  const word = ended ? 'Pronto' : mode === 'paused' ? 'Pausado' : inhale ? 'Inspire' : 'Expire';
  const hint = ended ? 'Você fez uma pausa. Retome quando estiver pronto(a).' : inhale ? 'Devagar, contando até quatro.' : 'Devagar, contando até seis.';

  return (
    <div className="phone">
      <div className="phone-screen">
        <p className="phone-k">Respiração 4–6</p>
        <div className="orb">
          <span className="orb-ring" />
          <span className="orb-fill" style={{ transform: `scale(${ended ? 0.85 : scale})` }} />
          <span className="orb-word" aria-live="off">
            {word}
          </span>
        </div>
        <p className="phone-s" role="status">
          {hint}
        </p>
        <div className="phone-btns">
          {ended ? (
            <>
              <button type="button" className="phone-b1" onClick={() => { setElapsed(0); setMode('running'); }}>
                Recomeçar
              </button>
              <Link href="/pausar-agora/respiracao-4-6" className="phone-b2">
                Ver prática
              </Link>
            </>
          ) : (
            <>
              <button type="button" className="phone-b1" aria-pressed={mode === 'paused'} onClick={() => setMode(mode === 'paused' ? 'running' : 'paused')}>
                {mode === 'paused' ? 'Retomar' : 'Pausar'}
              </button>
              <button type="button" className="phone-b2" onClick={() => setMode('ended')}>
                Encerrar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
