import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/layout/PageChrome';
import { MapEmbed } from '@/components/map/MapEmbed';
import { SaveButton } from '@/components/ui/cards';
import { Button, Notice, Tag } from '@/components/ui/primitives';
import { getPlace, places } from '@/data/places';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return places.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPlace((await params).slug);
  return { title: p?.name ?? 'Lugar', description: p?.why };
}

export default async function PlacePage({ params }: Props) {
  const p = getPlace((await params).slug);
  if (!p) notFound();
  return (
    <div className="pg-wrap pg-page" style={{ paddingTop: 'var(--space-10)' }}>
      <div className="mp-detail">
        <div className="pg-stack" style={{ gap: 'var(--space-6)' }}>
          <Breadcrumb items={[{ label: 'Mapa', href: '/mapa' }, { label: p.name }]} />
          <div className="dz-tags-row">
            <Tag tone="forest">{p.category}</Tag>
            <Tag>{p.region}</Tag>
          </div>
          <h1 className="pg-h1 pg-h1-inner">{p.name}</h1>
          <p className="pg-lead">
            {p.city} ({p.uf})
          </p>
          <h2 className="dz-card-title">Por que combina com desaceleração</h2>
          <p className="pg-prose">{p.why}</p>
          <dl className="mp-dl">
            <dt>Acesso e cuidados</dt>
            <dd>{p.access}</dd>
            <dt>Melhor uso ou período</dt>
            <dd>{p.bestTime}</dd>
            <dt>Fonte</dt>
            <dd>
              <a className="dz-link" href={p.sourceUrl} target="_blank" rel="noopener noreferrer">
                {p.sourceName}
              </a>
            </dd>
            <dt>Verificação</dt>
            <dd>{p.verification}</dd>
          </dl>
          <div className="ct-actions">
            <Button variant="primary" icon="external-link" external href={p.mapsUrl}>
              Abrir no Google Maps
            </Button>
            {p.instagram ? (
              <Button variant="secondary" icon="external-link" external href={p.instagram}>
                Instagram
              </Button>
            ) : null}
            <SaveButton kind="point" id={p.id} label={p.name} />
          </div>
        </div>
        <div className="pg-stack" style={{ gap: 'var(--space-4)' }}>
          <MapEmbed query={p.mapQuery} title={p.name} mapsUrl={p.mapsUrl} height={440} />
          <Notice tone="warning" title="Confirme antes de ir">
            O funcionamento, os horários e as regras devem ser reconfirmados no perfil oficial e na fonte acima. Avalie também a segurança do trajeto e as condições do tempo.
          </Notice>
        </div>
      </div>
    </div>
  );
}
