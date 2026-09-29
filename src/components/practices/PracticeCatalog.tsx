'use client';

import { useState } from 'react';
import { CONTEXTS, CONTEXT_SHORT, DURATION_BUCKETS, NEEDS, filterPractices, practices } from '@/data/practices';
import type { ContextId, NeedId } from '@/data/types';
import { PracticeCard } from '@/components/ui/cards';
import { Field, FilterChips } from '@/components/ui/forms';
import { Button, EmptyState } from '@/components/ui/primitives';

export function PracticeCatalog() {
  const [duration, setDuration] = useState<string | null>(null);
  const [needs, setNeeds] = useState<NeedId[]>([]);
  const [contexts, setContexts] = useState<ContextId[]>([]);
  const [query, setQuery] = useState('');

  const list = filterPractices(practices, { duration, needs, contexts, query });
  const active = Boolean(duration || needs.length || contexts.length || query);

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <div className="pg-filters">
        <Field label="Buscar prática" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex.: respiração, alongamento" />
        <FilterChips label="Quanto tempo você tem?" options={DURATION_BUCKETS.map((b) => b.label)} value={duration} onChange={(v) => setDuration(v as string | null)} />
        <FilterChips label="Como você está?" multiple options={NEEDS.map((n) => ({ value: n.id, label: n.label }))} value={needs} onChange={(v) => setNeeds(v as NeedId[])} />
        <FilterChips label="Onde você está?" multiple options={CONTEXTS.map((c) => ({ value: c.id, label: c.label }))} value={contexts} onChange={(v) => setContexts(v as ContextId[])} />
        {active ? (
          <div>
            <Button
              variant="quiet"
              icon="x"
              onClick={() => {
                setDuration(null);
                setNeeds([]);
                setContexts([]);
                setQuery('');
              }}
            >
              Limpar filtros
            </Button>
          </div>
        ) : null}
      </div>

      <p className="pg-count" role="status" aria-live="polite">
        {list.length === 1 ? '1 prática encontrada' : `${list.length} práticas encontradas`}
      </p>

      {list.length ? (
        <div className="pg-grid3">
          {list.map((p) => (
            <PracticeCard
              key={p.id}
              id={p.id}
              title={p.title}
              duration={p.durationLabel}
              category={p.category}
              goal={p.shortDescription}
              contexts={p.contexts.slice(0, 3).map((c) => CONTEXT_SHORT[c])}
              icon={p.icon}
              tone={p.tone}
              href={`/pausar-agora/${p.slug}`}
            />
          ))}
        </div>
      ) : (
        <EmptyState icon="search" title="Nenhuma prática com esses filtros">
          Tente afrouxar um filtro. Uma respiração de um minuto quase sempre cabe.
        </EmptyState>
      )}
    </div>
  );
}
