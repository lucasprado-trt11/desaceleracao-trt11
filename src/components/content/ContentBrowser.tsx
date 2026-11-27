'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { CONTENT_FORMATS, EDITORIAS, contents, filterContents, sortContents, type ContentSort } from '@/data/contents';
import { NEEDS } from '@/data/practices';
import { ContentCard } from '@/components/ui/cards';
import { Field, FilterChips, SelectField } from '@/components/ui/forms';
import { Button, EmptyState } from '@/components/ui/primitives';
import { useFavorites } from '@/lib/favorites';

const DURATIONS: Record<string, number> = { 'Até 3 min': 3, 'Até 5 min': 5, 'Até 8 min': 8 };
const SORTS: { value: ContentSort; label: string }[] = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'curtos', label: 'Mais curtos' },
  { value: 'salvos', label: 'Salvos primeiro' },
];
const PAGE = 6;

export function ContentBrowser() {
  const [query, setQuery] = useState('');
  const [format, setFormat] = useState<string | null>(null);
  const fromUrl = useSearchParams().get('editoria');
  const [editoria, setEditoria] = useState<string | null>(fromUrl && EDITORIAS.includes(fromUrl as (typeof EDITORIAS)[number]) ? fromUrl : null);
  const [duration, setDuration] = useState<string | null>(null);
  const [need, setNeed] = useState<string | null>(null);
  const [sort, setSort] = useState<ContentSort>('recentes');
  const [shown, setShown] = useState(PAGE);
  const { favorites } = useFavorites();

  const filtered = filterContents(contents, { query, format, editoria, maxMinutes: duration ? DURATIONS[duration] : null, need });
  const list = sortContents(filtered, sort, favorites.content);
  const visible = list.slice(0, shown);
  const reset = () => { setQuery(''); setFormat(null); setEditoria(null); setDuration(null); setNeed(null); setShown(PAGE); };
  const wrap = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setShown(PAGE); };

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <div className="pg-filters">
        <div className="pg-toolbar">
          <div style={{ flex: '1 1 280px' }}>
            <Field label="Buscar conteúdo" type="search" value={query} onChange={(e) => wrap(setQuery)(e.target.value)} placeholder="Ex.: encerrar o expediente" />
          </div>
          <div style={{ flex: '0 1 240px' }}>
            <SelectField label="Ordenar por" value={SORTS.find((s) => s.value === sort)!.label} options={SORTS.map((s) => s.label)} onChange={(l) => setSort(SORTS.find((s) => s.label === l)!.value)} />
          </div>
        </div>
        <FilterChips label="Formato" options={Object.values(CONTENT_FORMATS)} value={format} onChange={wrap((v) => setFormat(v as string | null))} />
        <FilterChips label="Editoria" options={EDITORIAS} value={editoria} onChange={wrap((v) => setEditoria(v as string | null))} />
        <FilterChips label="Duração" options={Object.keys(DURATIONS)} value={duration} onChange={wrap((v) => setDuration(v as string | null))} />
        <FilterChips label="Necessidade" options={NEEDS.map((n) => ({ value: n.id, label: n.label }))} value={need} onChange={wrap((v) => setNeed(v as string | null))} />
        {query || format || editoria || duration || need ? (
          <div><Button variant="quiet" icon="x" onClick={reset}>Limpar filtros</Button></div>
        ) : null}
      </div>

      <p className="pg-count" role="status" aria-live="polite">
        {list.length === 1 ? '1 conteúdo encontrado' : `${list.length} conteúdos encontrados`}
      </p>

      {list.length ? (
        <>
          <div className="pg-grid3">
            {visible.map((c) => (
              <ContentCard key={c.id} type={CONTENT_FORMATS[c.type]} editoria={c.category} title={c.title} excerpt={c.excerpt} duration={c.durationLabel} tone={c.tone} sun={c.sun} href={`/conteudos/${c.slug}`} />
            ))}
          </div>
          {visible.length < list.length ? (
            <div className="dz-controls">
              <Button variant="secondary" icon="plus" onClick={() => setShown(shown + PAGE)}>
                Mostrar mais ({list.length - visible.length})
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <EmptyState icon="search" title="Nada por aqui">
          Não encontramos esse conteúdo. Tente outro termo ou explore uma prática rápida.
        </EmptyState>
      )}
    </div>
  );
}
