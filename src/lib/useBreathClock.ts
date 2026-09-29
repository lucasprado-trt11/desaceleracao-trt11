'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { BreathPattern } from '@/data/types';

export function buildPhases(p: BreathPattern) {
  const out: { k: 'in' | 'hold' | 'out' | 'hold2'; label: string; s: number }[] = [{ k: 'in', label: 'Inspire', s: p.inhale }];
  if (p.hold) out.push({ k: 'hold', label: 'Segure', s: p.hold });
  out.push({ k: 'out', label: 'Expire', s: p.exhale });
  if (p.holdOut) out.push({ k: 'hold2', label: 'Pause', s: p.holdOut });
  return out;
}

/** Relógio de respiração de 1 s: fases, contagem e tempo decorrido. */
export function useBreathClock(pattern: BreathPattern, totalSeconds: number) {
  const phases = useMemo(() => buildPhases(pattern), [pattern]);
  const [running, setRunning] = useState(false);
  const [idx, setIdx] = useState(0);
  const [count, setCount] = useState(phases[0].s);
  const [elapsed, setElapsed] = useState(0);
  const finished = elapsed >= totalSeconds;

  useEffect(() => {
    if (!running || finished) return;
    const t = setTimeout(() => {
      const e = elapsed + 1;
      setElapsed(e);
      if (e >= totalSeconds) {
        setRunning(false);
        return;
      }
      if (count > 1) setCount(count - 1);
      else {
        const n = (idx + 1) % phases.length;
        setIdx(n);
        setCount(phases[n].s);
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [running, finished, elapsed, count, idx, phases, totalSeconds]);

  const reset = useCallback(() => {
    setRunning(false);
    setIdx(0);
    setCount(phases[0].s);
    setElapsed(0);
  }, [phases]);

  return { phases, running, setRunning, idx, cur: phases[idx], count, elapsed, finished, reset };
}
