'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { searchAll } from '@/lib/search';
import { Field } from '@/components/ui/forms';
import { Button, EmptyState, Tag } from '@/components/ui/primitives';

export function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const q = params.get('q') ?? '';
  const [value, setValue] = useState(q);
  const hits = searchAll(q);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    router.push(value.trim() ? `/buscar?q=${encodeURIComponent(value.trim())}` : '/buscar');
  };

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <form onSubmit={submit} role="search" className="dz-search-row" style={{ alignItems: 'flex-end' }}>
        <div style={{ flex: 1 }}><Field label="Buscar no portal" type="search" value={value} onChange={(e) => setValue(e.target.value)} /></div>
        <Button type="submit" variant="primary" icon="search">Buscar</Button>
      </form>
      {q ? <p className="pg-count" role="status" aria-live="polite">{hits.length === 1 ? '1 resultado' : `${hits.length} resultados`} para “{q}”</p> : null}
      {q && hits.length === 0 ? (
        <EmptyState icon="search" action={<Button variant="primary" href="/pausar-agora">Explorar uma prática rápida</Button>}>
          Não encontramos esse conteúdo. Tente outro termo ou explore uma prática rápida.
        </EmptyState>
      ) : null}
      <ul className="bk-list">
        {hits.map((h) => (
          <li key={h.href} className="dz-card bk-item" style={{ position: 'relative' }}>
            <div>
              <Tag tone="primary">{h.kind}</Tag>
              <h2 className="dz-card-title" style={{ marginTop: 8 }}><Link href={h.href} className="dz-stretch">{h.title}</Link></h2>
              <p className="dz-card-text">{h.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
