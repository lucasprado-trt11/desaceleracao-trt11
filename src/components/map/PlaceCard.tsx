'use client';

import Link from 'next/link';
import type { Place } from '@/data/places';
import { SaveButton } from '@/components/ui/cards';
import { Icon } from '@/components/ui/Icon';
import { Button, Tag } from '@/components/ui/primitives';

export function PlaceCard({ place, selected, onShowMap }: { place: Place; selected?: boolean; onShowMap?: (p: Place) => void }) {
  return (
    <article className="dz-card dz-point place-card" aria-current={selected ? 'true' : undefined}>
      <div className="dz-point-head">
        <span className="dz-point-pin dz-tone-forest">
          <Icon name="map-pin" size={22} />
        </span>
        <div>
          <h3 className="dz-card-title">
            <Link href={`/mapa/${place.slug}`} className="dz-stretch">
              {place.name}
            </Link>
          </h3>
          <p className="dz-caption dz-muted">
            {place.city} ({place.uf})
          </p>
        </div>
      </div>
      <div className="dz-tags-row">
        <Tag tone="forest">{place.category}</Tag>
      </div>
      <p className="dz-card-text">{place.why}</p>
      <dl className="place-dl">
        <dt>Acesso e cuidados</dt>
        <dd>{place.access}</dd>
        <dt>Melhor uso ou período</dt>
        <dd>{place.bestTime}</dd>
      </dl>
      <div className="dz-card-actions place-actions">
        {onShowMap ? (
          <Button variant="primary" size="sm" icon="map" onClick={() => onShowMap(place)} aria-label={`Ver ${place.name} no mapa`}>
            Ver no mapa
          </Button>
        ) : null}
        <Button variant="secondary" size="sm" icon="external-link" external href={place.mapsUrl} aria-label={`Abrir ${place.name} no Google Maps (nova aba)`}>
          Google Maps
        </Button>
        <SaveButton kind="point" id={place.id} label={place.name} />
      </div>
    </article>
  );
}
