'use client';

import Link from 'next/link';
import { isCnesUnit, type Program } from '@/data/programs';
import { Icon } from '@/components/ui/Icon';
import { Button, Tag } from '@/components/ui/primitives';

export function ProgramCard({ program: p }: { program: Program }) {
  const cnes = isCnesUnit(p);
  return (
    <article className="dz-card dz-point place-card">
      <div className="dz-point-head">
        <span className={`dz-point-pin ${cnes ? 'dz-tone-primary' : 'dz-tone-river'}`}>
          <Icon name={cnes ? 'shield-check' : 'heart'} size={22} />
        </span>
        <div>
          <h3 className="dz-card-title">
            <Link href={`/praticas-gratuitas/${p.slug}`} className="dz-stretch">
              {p.name}
            </Link>
          </h3>
          <p className="dz-caption dz-muted">
            {p.city} ({p.uf})
          </p>
        </div>
      </div>
      <div className="dz-tags-row">
        <Tag tone={cnes ? 'primary' : 'river'}>{p.offerType}</Tag>
        <Tag>{p.free}</Tag>
      </div>
      <p className="dz-card-text">{p.practices}</p>
      <dl className="place-dl">
        <dt>Como acessar</dt>
        <dd>{p.howToAccess}</dd>
        <dt>Verificação</dt>
        <dd>{p.verification}</dd>
      </dl>
      <div className="dz-card-actions place-actions">
        <Button variant="secondary" size="sm" icon="external-link" external href={p.mapsUrl} aria-label={`Abrir ${p.name} no Google Maps (nova aba)`}>
          Google Maps
        </Button>
        <Button variant="quiet" size="sm" iconEnd="arrow-right" href={`/praticas-gratuitas/${p.slug}`} aria-label={`Detalhes de ${p.name}`}>
          Detalhes
        </Button>
      </div>
    </article>
  );
}
