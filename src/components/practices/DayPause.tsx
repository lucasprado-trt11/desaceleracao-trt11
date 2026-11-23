'use client';

import { useSyncExternalStore } from 'react';
import { practiceOfTheDay, practices } from '@/data/practices';
import { Button, Tag } from '@/components/ui/primitives';
import { SaveButton } from '@/components/ui/cards';
import { BreathingGuide } from './BreathingGuide';

const STEP_TEXT: Record<string, string> = {
  'respiracao-4-6': 'Inspire por quatro tempos. Expire por seis. Repita por dois minutos.',
  'respiracao-quadrada': 'Inspire, segure, expire e pause, sempre por quatro tempos. Repita por dois minutos.',
};

/** "Pausa do dia": a prática muda a cada dia e é escolhida no navegador (a página é estática). */
export function DayPause() {
  const slug = useSyncExternalStore(
    () => () => {},
    () => practiceOfTheDay().slug,
    () => practices[0].slug,
  );
  const practice = practices.find((p) => p.slug === slug) ?? practices[0];
  const b = practice.breath ?? { inhale: 4, exhale: 6 };
  return (
    <div className="pg-band hm-day">
      <div className="hm-day-copy">
        <p className="pg-over day-over">
          <span className="pg-idx">01</span>Pausa do dia
        </p>
        <h2 id="day-t" className="pg-h2">
          {practice.title}
        </h2>
        <p className="hm-day-steps">{STEP_TEXT[practice.slug] ?? practice.shortDescription}</p>
        <div className="hm-opts">
          <Tag icon="volume-x">Modo silencioso</Tag>
          <Tag icon="eye">Animação</Tag>
          <Tag icon="headphones">Áudio com orientação</Tag>
          <Tag icon="book-open">Transcrição</Tag>
        </div>
        <div className="dz-controls" style={{ justifyContent: 'flex-start', marginTop: 8 }}>
          <Button variant="primary" icon="play" href={`/pausar-agora/${practice.slug}`}>
            Começar agora
          </Button>
          <Button variant="secondary" icon="list-checks" href={`/pausar-agora/${practice.slug}#como-fazer`}>
            Ler as instruções
          </Button>
          <SaveButton kind="practice" id={practice.id} label={practice.title} />
        </div>
      </div>
      <div className="hm-day-guide">
        <BreathingGuide key={practice.slug} {...b} />
      </div>
    </div>
  );
}
