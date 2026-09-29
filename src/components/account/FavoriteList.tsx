'use client';

import { contents, CONTENT_FORMATS } from '@/data/contents';
import { places } from '@/data/places';
import { practices, CONTEXT_SHORT } from '@/data/practices';
import { useFavorites } from '@/lib/favorites';
import { PlaceCard } from '@/components/map/PlaceCard';
import { ContentCard, PracticeCard } from '@/components/ui/cards';
import { EmptyState } from '@/components/ui/primitives';

export function FavoriteList() {
  const { favorites } = useFavorites();
  const fp = practices.filter((p) => favorites.practice.includes(p.id));
  const fc = contents.filter((c) => favorites.content.includes(c.id));
  const fm = places.filter((m) => favorites.point.includes(m.id));

  if (!fp.length && !fc.length && !fm.length)
    return <EmptyState icon="bookmark">Você ainda não salvou práticas. Quando encontrar algo que faça sentido, guarde aqui para voltar depois.</EmptyState>;

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-10)' }}>
      {fp.length ? (
        <section aria-labelledby="fp"><h2 id="fp" className="pg-h3" style={{ marginBottom: 16 }}>Práticas</h2>
          <div className="pg-grid3">{fp.map((p) => <PracticeCard key={p.id} id={p.id} title={p.title} duration={p.durationLabel} category={p.category} goal={p.shortDescription} contexts={p.contexts.slice(0, 2).map((c) => CONTEXT_SHORT[c])} icon={p.icon} tone={p.tone} href={`/pausar-agora/${p.slug}`} />)}</div>
        </section>
      ) : null}
      {fc.length ? (
        <section aria-labelledby="fc"><h2 id="fc" className="pg-h3" style={{ marginBottom: 16 }}>Conteúdos</h2>
          <div className="pg-grid3">{fc.map((c) => <ContentCard key={c.id} type={CONTENT_FORMATS[c.type]} editoria={c.category} title={c.title} duration={c.durationLabel} tone={c.tone} sun={c.sun} href={`/conteudos/${c.slug}`} />)}</div>
        </section>
      ) : null}
      {fm.length ? (
        <section aria-labelledby="fm"><h2 id="fm" className="pg-h3" style={{ marginBottom: 16 }}>Lugares</h2>
          <div className="pg-grid2">{fm.map((m) => <PlaceCard key={m.id} place={m} />)}</div>
        </section>
      ) : null}
    </div>
  );
}
