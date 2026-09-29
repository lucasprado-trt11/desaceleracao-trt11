'use client';

import { useEffect, useMemo, useState } from 'react';
import { Button } from '@/components/ui/primitives';
import { Switch } from '@/components/ui/forms';
import { useReducedMotion } from '@/lib/preferences';

export type BreathingGuideProps = {
  inhale?: number;
  hold?: number;
  exhale?: number;
  holdOut?: number;
  instruction?: string;
  /** Controlado quando definido; caso contrário, o guia mantém o próprio estado. */
  animation?: boolean;
  onAnimationChange?: (v: boolean) => void;
  hideSwitch?: boolean;
  /** Duração total em segundos. Sem valor, o guia segue até ser pausado. */
  totalSeconds?: number;
  onDone?: () => void;
  onStart?: () => void;
  className?: string;
};

export const fmtClock = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

export function BreathingGuide({
  inhale = 4, hold = 0, exhale = 6, holdOut = 0, instruction, animation, onAnimationChange, hideSwitch, totalSeconds, onDone, onStart, className,
}: BreathingGuideProps) {
  const phases = useMemo(() => {
    const p: { k: 'in' | 'hold' | 'out' | 'hold2'; label: string; s: number }[] = [{ k: 'in', label: 'Inspire', s: inhale }];
    if (hold) p.push({ k: 'hold', label: 'Segure', s: hold });
    p.push({ k: 'out', label: 'Expire', s: exhale });
    if (holdOut) p.push({ k: 'hold2', label: 'Pause', s: holdOut });
    return p;
  }, [inhale, hold, exhale, holdOut]);

  const [running, setRunning] = useState(false);
  const [idx, setIdx] = useState(0);
  const [count, setCount] = useState(phases[0].s);
  const [elapsed, setElapsed] = useState(0);
  const reduced = useReducedMotion();
  const [innerAnim, setInnerAnim] = useState<boolean | null>(null);
  const anim = animation !== undefined ? animation : (innerAnim ?? !reduced);
  const finished = totalSeconds != null && elapsed >= totalSeconds;

  useEffect(() => {
    if (!running || finished) return;
    const t = setTimeout(() => {
      const nextElapsed = elapsed + 1;
      setElapsed(nextElapsed);
      if (totalSeconds != null && nextElapsed >= totalSeconds) {
        setRunning(false);
        onDone?.();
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
  }, [running, count, idx, elapsed, finished, phases, totalSeconds, onDone]);

  const cur = phases[idx];
  const scale = !running ? 0.72 : cur.k === 'in' || cur.k === 'hold' ? 1 : 0.62;
  const circleStyle = anim ? { transform: `scale(${scale})`, transitionDuration: `${running ? cur.s : 0.3}s` } : undefined;
  const pattern = `${inhale}–${hold ? `${hold}–` : ''}${exhale}${holdOut ? `–${holdOut}` : ''}`;
  const started = elapsed > 0;

  const setAnim = (v: boolean) => {
    setInnerAnim(v);
    onAnimationChange?.(v);
  };
  const reset = () => {
    setRunning(false);
    setIdx(0);
    setCount(phases[0].s);
    setElapsed(0);
  };

  return (
    <div className={['dz-breath', !anim && 'dz-breath-static', className].filter(Boolean).join(' ')}>
      <div className="dz-breath-stage">
        <div className="dz-breath-halo" aria-hidden="true" />
        <div className="dz-breath-circle" style={circleStyle} aria-hidden="true" />
        <div className="dz-breath-label" aria-live="polite">
          <span className="dz-breath-phase">{finished ? 'Pausa concluída' : running ? cur.label : 'Pronto(a)?'}</span>
          <span className="dz-breath-count">{finished ? '' : running ? `${count} ${count === 1 ? 'tempo' : 'tempos'}` : pattern}</span>
        </div>
      </div>
      <p className="dz-breath-text">
        {finished
          ? 'Você fez uma pausa.'
          : running
            ? `${cur.label} devagar, contando até ${cur.s}.`
            : (instruction ?? `Inspire por ${inhale} tempos. Expire por ${exhale}. Faça no seu ritmo.`)}
      </p>
      {totalSeconds != null ? (
        <div className="dz-progress" role="progressbar" aria-label="Progresso da pausa" aria-valuemin={0} aria-valuemax={totalSeconds} aria-valuenow={Math.min(elapsed, totalSeconds)} aria-valuetext={`Restam ${fmtClock(Math.max(totalSeconds - elapsed, 0))}`}>
          <span className="dz-progress-bar" style={{ width: `${Math.min(100, (elapsed / totalSeconds) * 100)}%` }} />
          <span className="dz-progress-text">Restam {fmtClock(Math.max(totalSeconds - elapsed, 0))}</span>
        </div>
      ) : null}
      <div className="dz-controls">
        {finished ? (
          <Button variant="river" icon="rotate-ccw" onClick={reset}>
            De novo
          </Button>
        ) : (
          <Button
            variant={running ? 'secondary' : 'river'}
            icon={running ? 'pause' : 'play'}
            onClick={() => {
              if (!running && !started) onStart?.();
              setRunning(!running);
            }}
          >
            {running ? 'Pausar' : started ? 'Retomar' : 'Começar'}
          </Button>
        )}
        {!finished ? (
          <Button variant="quiet" icon="rotate-ccw" onClick={reset}>
            Reiniciar
          </Button>
        ) : null}
        {hideSwitch ? null : <Switch checked={anim} onChange={setAnim}>Animação</Switch>}
      </div>
    </div>
  );
}
