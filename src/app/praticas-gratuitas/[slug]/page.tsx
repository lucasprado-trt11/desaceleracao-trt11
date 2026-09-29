import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/layout/PageChrome';
import { MapEmbed } from '@/components/map/MapEmbed';
import { Button, Notice, Tag } from '@/components/ui/primitives';
import { getProgram, isCnesUnit, programs } from '@/data/programs';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return programs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProgram((await params).slug);
  return { title: p?.name ?? 'Prática gratuita', description: p?.practices };
}

export default async function ProgramPage({ params }: Props) {
  const p = getProgram((await params).slug);
  if (!p) notFound();
  const cnes = isCnesUnit(p);
  return (
    <div className="pg-wrap pg-page" style={{ paddingTop: 'var(--space-10)' }}>
      <div className="mp-detail">
        <div className="pg-stack" style={{ gap: 'var(--space-6)' }}>
          <Breadcrumb items={[{ label: 'Práticas gratuitas', href: '/praticas-gratuitas' }, { label: p.name }]} />
          <div className="dz-tags-row">
            <Tag tone={cnes ? 'primary' : 'river'}>{p.offerType}</Tag>
            <Tag>{p.region}</Tag>
          </div>
          <h1 className="pg-h1 pg-h1-inner">{p.name}</h1>
          <p className="pg-lead">
            {p.city} ({p.uf})
          </p>
          <h2 className="dz-card-title">Práticas identificadas</h2>
          <p className="pg-prose">{p.practices}</p>
          <dl className="mp-dl">
            <dt>Público e critérios</dt>
            <dd>{p.audience}</dd>
            <dt>Como acessar</dt>
            <dd>{p.howToAccess}</dd>
            <dt>Gratuidade</dt>
            <dd>{p.free}</dd>
            <dt>Verificação</dt>
            <dd>{p.verification}</dd>
            {p.cnes ? (
              <>
                <dt>Código CNES</dt>
                <dd>{p.cnes}</dd>
              </>
            ) : null}
            <dt>Fonte</dt>
            <dd>
              <a className="dz-link" href={p.sourceUrl} target="_blank" rel="noopener noreferrer">
                {p.sourceName}
              </a>
            </dd>
            <dt>Cuidados</dt>
            <dd>{p.notes}</dd>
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
          </div>
        </div>
        <div className="pg-stack" style={{ gap: 'var(--space-4)' }}>
          <MapEmbed query={p.mapQuery} title={p.name} mapsUrl={p.mapsUrl} height={440} />
          <Notice tone="health">
            Estas práticas são recursos de cuidado e não substituem atendimento médico ou psicológico. Se precisar, procure a unidade de saúde de referência.
          </Notice>
        </div>
      </div>
    </div>
  );
}
