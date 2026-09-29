'use client';

import { useCallback, useState } from 'react';
import type { Practice } from '@/data/types';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/primitives';
import { FilterChips } from '@/components/ui/forms';
import { SaveButton } from '@/components/ui/cards';
import { useReducedMotion } from '@/lib/preferences';
import { AudioPlayer, practiceAudioSrc } from './AudioControls';
import { BreathingGuide } from './BreathingGuide';
import { Completion } from './Completion';
import { PauseTimer } from './PauseTimer';

type Mode = 'animation' | 'text' | 'audio';

const MODES: { id: Mode; label: string; icon: string }[] = [
  { id: 'animation', label: 'Animação', icon: 'waves' },
  { id: 'text', label: 'Texto', icon: 'type' },
  { id: 'audio', label: 'Áudio', icon: 'headphones' },
];

const minLabel = (s: number) => (s < 60 ? `${s} s` : `${s / 60} min`);

export function PracticePlayer({ practice }: { practice: Practice }) {
  const [seconds, setSeconds] = useState(practice.durations[0]);
  const reduced = useReducedMotion();
  const [choice, setMode] = useState<Mode | null>(null);
  const mode: Mode = choice ?? (reduced ? 'text' : 'animation');
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(0);
  const [step, setStep] = useState(0);
  const available = MODES.filter((m) => (m.id === 'animation' ? practice.format.includes('animation') : m.id === 'audio' ? practice.format.includes('audio') : true));

  const onDone = useCallback(() => setDone(true), []);
  const restart = () => {
    setDone(false);
    setStep(0);
    setRound((r) => r + 1);
  };

  const n = practice.steps.length;
  const onTick = useCallback(
    (left: number) => setStep(Math.min(n - 1, Math.floor(((seconds - left) / seconds) * n))),
    [n, seconds],
  );

  const options = [...practice.durations].sort((a, b) => a - b);

  return (
    <section className="pr-stage" aria-label="Prática guiada">
      {options.length > 1 ? (
        <FilterChips
          label="Duração"
          options={options.map((d) => ({ value: String(d), label: minLabel(d) }))}
          value={String(seconds)}
          onChange={(v) => {
            if (typeof v === 'string') {
              setSeconds(Number(v));
              setDone(false);
              setStep(0);
              setRound((r) => r + 1);
            }
          }}
        />
      ) : null}

      <div className="pr-modes" role="group" aria-label="Modo da prática">
        {available.map((m) => (
          <button key={m.id} type="button" className="pr-mode" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>
            <Icon name={m.icon} size={16} />
            {m.label}
          </button>
        ))}
      </div>

      {done ? (
        <Completion>
          <Button variant="river" icon="rotate-ccw" onClick={restart}>
            Fazer de novo
          </Button>
          <Button variant="secondary" href="/pausar-agora">
            Outras práticas
          </Button>
          <SaveButton kind="practice" id={practice.id} label={practice.title} />
        </Completion>
      ) : mode === 'audio' ? (
        <AudioPlayer key={seconds} src={practiceAudioSrc(practice.slug, seconds)} label={`Narração guiada (${minLabel(seconds)})`} />
      ) : practice.breath ? (
        <BreathingGuide
          key={`${round}-${seconds}`}
          {...practice.breath}
          totalSeconds={seconds}
          animation={mode === 'animation'}
          hideSwitch
          onDone={onDone}
        />
      ) : (
        <div className="pr-steps-player">
          <PauseTimer key={`${round}-${seconds}`} seconds={seconds} ring={mode === 'animation'} onTick={onTick} onDone={onDone} />
          <div className="pr-now" aria-live="polite">
            <p className="dz-overline dz-muted">{`Passo ${step + 1} de ${n}`}</p>
            <p className="pr-now-text">{practice.steps[step]}</p>
          </div>
          <div className="dz-controls">
            <Button variant="quiet" size="sm" icon="chevron-left" disabled={step === 0} onClick={() => setStep(step - 1)}>
              Anterior
            </Button>
            <Button variant="quiet" size="sm" iconEnd="chevron-right" disabled={step >= n - 1} onClick={() => setStep(step + 1)}>
              Próximo
            </Button>
          </div>
        </div>
      )}

      <details className="pr-trans">
        <summary>Transcrição</summary>
        <p className="dz-card-text">{practice.transcript}</p>
      </details>
    </section>
  );
}
