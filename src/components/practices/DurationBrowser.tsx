'use client';

import { useState } from 'react';
import { DURATION_BUCKETS, CONTEXT_SHORT, filterPractices, practices } from '@/data/practices';
import { FilterChips } from '@/components/ui/forms';
import { PracticeCard } from '@/components/ui/cards';
import { EmptyState } from '@/components/ui/primitives';

/** Seção "Quanto tempo você tem?" da home. */
const fmt = (sec: number) => (sec < 60 ? `${sec} s` : `${sec / 60} min`);

export function DurationBrowser() {
  const [duration, setDuration] = useState<string | null>('1 min');
  const bucket = DURATION_BUCKETS.find((b) => b.label === duration);
  const list = filterPractices(practices, { duration }).slice(0, 3);
  const labelFor = (d: number[], fallback: string) => {
    const hit = bucket ? d.find((x) => x >= bucket.min && x <= bucket.max) : undefined;
    return hit ? fmt(hit) : fallback;
  };
  return (
    <>
      <div style={{ marginBottom: 32 }}>
        <FilterChips label="Filtrar por duração" options={DURATION_BUCKETS.map((b) => b.label)} value={duration} onChange={(v) => setDuration(v as string | null)} />
      </div>
      <div className="pg-grid3" aria-live="polite">
        {list.length ? (
          list.map((p) => (
            <PracticeCard
              key={p.id}
              id={p.id}
              title={p.title}
              duration={labelFor(p.durations, p.durationLabel)}
              category={p.category}
              goal={p.shortDescription}
              contexts={p.contexts.slice(0, 2).map((c) => CONTEXT_SHORT[c])}
              icon={p.icon}
              tone={p.tone}
              href={`/pausar-agora/${p.slug}`}
            />
          ))
        ) : (
          <EmptyState icon="clock" className="pg-empty">
            Nenhuma prática nessa duração. Escolha outro tempo ou veja todas as práticas.
          </EmptyState>
        )}
      </div>
    </>
  );
}
