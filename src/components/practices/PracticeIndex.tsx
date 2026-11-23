'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CONTEXT_SHORT, DURATION_BUCKETS, filterPractices, practices } from '@/data/practices';
import { Icon } from '@/components/ui/Icon';

const fmt = (sec: number) => (sec < 60 ? `${sec} s` : `${sec / 60} min`);

/** "Quanto tempo você tem?" como índice editorial: tempos em texto e linhas finas, sem cartões. */
export function PracticeIndex() {
  const [duration, setDuration] = useState<string>('3 min');
  const bucket = DURATION_BUCKETS.find((b) => b.label === duration);
  const list = filterPractices(practices, { duration });
  const timeFor = (d: number[], fallback: string) => {
    const hit = bucket ? d.find((x) => x >= bucket.min && x <= bucket.max) : undefined;
    return hit ? fmt(hit) : fallback;
  };

  return (
    <div className="index">
      <div className="index-tabs" role="group" aria-label="Filtrar por duração">
        {DURATION_BUCKETS.map((b) => (
          <button key={b.label} type="button" className="index-tab" aria-pressed={duration === b.label} onClick={() => setDuration(b.label)}>
            {b.label}
          </button>
        ))}
      </div>
      <ol className="index-list" aria-live="polite">
        {list.length ? (
          list.map((p, i) => (
            <li key={p.id}>
              <Link href={`/pausar-agora/${p.slug}`} className="index-row">
                <span className="index-n">{String(i + 1).padStart(2, '0')}</span>
                <span className="index-main">
                  <span className="index-title">{p.title}</span>
                  <span className="index-sub">{p.shortDescription}</span>
                  <span className="index-meta">{p.contexts.slice(0, 3).map((c) => CONTEXT_SHORT[c]).join(' · ')}</span>
                </span>
                <span className="index-time">{timeFor(p.durations, p.durationLabel)}</span>
                <span className="index-go" aria-hidden="true">
                  <Icon name="arrow-right" size={24} />
                </span>
              </Link>
            </li>
          ))
        ) : (
          <li className="index-empty">Nenhuma prática nessa duração. Escolha outro tempo.</li>
        )}
      </ol>
    </div>
  );
}
