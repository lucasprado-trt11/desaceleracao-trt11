'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/primitives';
import { fmtClock } from './BreathingGuide';

export type PauseTimerProps = {
  seconds?: number;
  onDone?: () => void;
  onEnd?: () => void;
  onTick?: (left: number) => void;
  onStart?: () => void;
  /** Mostra o anel de progresso (desligado no modo texto). */
  ring?: boolean;
  className?: string;
};

export function PauseTimer({ seconds = 60, onDone, onEnd, onTick, onStart, ring = true, className }: PauseTimerProps) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || left <= 0) return;
    const t = setTimeout(() => {
      const next = left - 1;
      setLeft(next);
      onTick?.(next);
      if (next <= 0) {
        setRunning(false);
        onDone?.();
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [running, left, onTick, onDone]);

  const R = 70;
  const C = 2 * Math.PI * R;
  const prog = 1 - left / seconds;

  const reset = () => {
    setRunning(false);
    setLeft(seconds);
    onTick?.(seconds);
  };

  return (
    <div className={['dz-timer', className].filter(Boolean).join(' ')}>
      <div className="dz-timer-ring">
        {ring ? (
          <svg viewBox="0 0 160 160" width="160" height="160" aria-hidden="true">
            <circle className="dz-timer-track" cx="80" cy="80" r={R} />
            <circle className="dz-timer-fill" cx="80" cy="80" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - prog)} transform="rotate(-90 80 80)" />
          </svg>
        ) : null}
        <div className="dz-timer-read" role="timer" aria-live="off" aria-label="Tempo restante">
          <span className="dz-numeral">{fmtClock(left)}</span>
        </div>
      </div>
      <p className="dz-sr" aria-live="polite">
        {left === 0 ? 'Pausa concluída.' : running ? '' : 'Temporizador pausado.'}
      </p>
      <div className="dz-controls">
        {left === 0 ? (
          <Button variant="river" icon="rotate-ccw" onClick={reset}>
            De novo
          </Button>
        ) : (
          <Button
            variant={running ? 'secondary' : 'river'}
            icon={running ? 'pause' : 'play'}
            onClick={() => {
              if (!running && left === seconds) onStart?.();
              setRunning(!running);
            }}
          >
            {running ? 'Pausar' : left < seconds ? 'Retomar' : 'Começar'}
          </Button>
        )}
        <Button variant="quiet" icon="rotate-ccw" onClick={reset} aria-label="Reiniciar temporizador">
          Reiniciar
        </Button>
        {onEnd ? (
          <Button variant="quiet" icon="x" onClick={onEnd}>
            Encerrar
          </Button>
        ) : null}
      </div>
    </div>
  );
}
