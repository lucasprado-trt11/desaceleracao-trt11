'use client';

import { useState } from 'react';
import type { BreathPattern } from '@/data/types';
import { Completion } from '@/components/practices/Completion';
import { fmtClock } from '@/components/practices/BreathingGuide';
import { Button } from '@/components/ui/primitives';
import { FilterChips, Switch } from '@/components/ui/forms';
import { usePreferences, useReducedMotion } from '@/lib/preferences';
import { useBreathClock } from '@/lib/useBreathClock';
import { useWaterSound } from '@/lib/useWaterSound';

const PATTERNS: Record<string, BreathPattern> = {
  '4–6': { inhale: 4, exhale: 6 },
  '5–5': { inhale: 5, exhale: 5 },
  'Quadrada 4–4–4–4': { inhale: 4, hold: 4, exhale: 4, holdOut: 4 },
  '4–7–8': { inhale: 4, hold: 7, exhale: 8 },
};
const CYCLES = [
  { value: '60', label: '1 min' },
  { value: '120', label: '2 min' },
  { value: '180', label: '3 min' },
  { value: '300', label: '5 min' },
];

function Game({ pattern, seconds, animated, sound, onSound, onExit }: { pattern: BreathPattern; seconds: number; animated: boolean; sound: boolean; onSound: (v: boolean) => void; onExit: () => void }) {
  const { running, setRunning, cur, count, elapsed, finished, reset } = useBreathClock(pattern, seconds);
  const { prefs, update } = usePreferences();
  useWaterSound(sound && running && !prefs.mute);
  const level = !running ? 0.35 : cur.k === 'in' || cur.k === 'hold' ? 0.8 : 0.3;
  const style = animated ? { transform: `translateY(${(1 - level) * 200}px)`, transitionDuration: `${running ? cur.s : 0.4}s` } : undefined;

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-6)', alignItems: 'center' }}>
      <div className="river-stage" role="img" aria-label={running ? `${cur.label}. ${count} ${count === 1 ? 'tempo' : 'tempos'}.` : 'Rio calmo, pronto para começar.'}>
        {animated ? (
          <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
            <g className="river-water2" style={style}>
              <path d="M0 40 C 100 10, 200 70, 300 40 S 500 10, 600 40 L600 600 L0 600 Z" />
            </g>
            <g className="river-water" style={style}>
              <path d="M0 70 C 120 40, 220 100, 320 70 S 500 40, 600 70 L600 600 L0 600 Z" />
            </g>
          </svg>
        ) : null}
        <div className="river-label" aria-live="polite">
          <span className="dz-breath-phase">{finished ? 'Pausa concluída' : running ? cur.label : 'Pronto(a)?'}</span>
          <span className="dz-breath-count">{finished ? '' : running ? `${count} ${count === 1 ? 'tempo' : 'tempos'}` : 'Toque em começar'}</span>
        </div>
      </div>

      <div className="dz-progress" role="progressbar" aria-label="Progresso" aria-valuemin={0} aria-valuemax={seconds} aria-valuenow={Math.min(elapsed, seconds)} aria-valuetext={`Restam ${fmtClock(Math.max(seconds - elapsed, 0))}`}>
        <span className="dz-progress-bar" style={{ width: `${Math.min(100, (elapsed / seconds) * 100)}%` }} />
        <span className="dz-progress-text">Restam {fmtClock(Math.max(seconds - elapsed, 0))}</span>
      </div>

      {finished ? (
        <Completion message="Você fez uma pausa. Retome quando estiver pronto(a).">
          <Button variant="river" icon="rotate-ccw" onClick={reset}>
            De novo
          </Button>
          <Button variant="secondary" onClick={onExit}>
            Mudar o ritmo
          </Button>
        </Completion>
      ) : (
        <div className="dz-controls" style={{ marginTop: 'var(--space-4)' }}>
          <Button variant={running ? 'secondary' : 'river'} icon={running ? 'pause' : 'play'} onClick={() => setRunning(!running)}>
            {running ? 'Pausar' : elapsed ? 'Retomar' : 'Começar'}
          </Button>
          <Button variant="quiet" icon="rotate-ccw" onClick={reset}>
            Reiniciar
          </Button>
          <Button variant="quiet" icon="x" onClick={onExit}>
            Encerrar
          </Button>
        </div>
      )}

      <div className="dz-controls">
        {prefs.mute ? (
          <Button variant="quiet" size="sm" icon="volume-2" onClick={() => update({ mute: false })}>
            Sons desligados — ligar nas preferências
          </Button>
        ) : (
          <Switch checked={sound} onChange={onSound}>
            Som de água
          </Switch>
        )}
      </div>
    </div>
  );
}

export function RioDoFolego() {
  const [pattern, setPattern] = useState('4–6');
  const [seconds, setSeconds] = useState('120');
  const reduced = useReducedMotion();
  const [textChoice, setTextMode] = useState<boolean | null>(null);
  const textMode = textChoice ?? reduced;
  const [sound, setSound] = useState(false);
  const [playing, setPlaying] = useState(false);

  return (
    <div className="gm">
      {!playing ? (
        <div className="gm-setup">
          <FilterChips label="Padrão de respiração" options={Object.keys(PATTERNS)} value={pattern} onChange={(v) => v && setPattern(v as string)} />
          <FilterChips label="Duração" options={CYCLES} value={seconds} onChange={(v) => v && setSeconds(v as string)} />
          <Switch checked={textMode} onChange={setTextMode}>
            Modo texto (sem animação)
          </Switch>
          <Button variant="primary" icon="play" onClick={() => setPlaying(true)}>
            Ir para o rio
          </Button>
        </div>
      ) : (
        <Game key={`${pattern}-${seconds}`} pattern={PATTERNS[pattern]} seconds={Number(seconds)} animated={!textMode} sound={sound} onSound={setSound} onExit={() => setPlaying(false)} />
      )}
    </div>
  );
}
