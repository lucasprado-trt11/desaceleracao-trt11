import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Blocks, Checklist, Quiz, ShareButton } from '@/components/content/ArticleParts';
import { AudioPlayer, contentAudioSrc } from '@/components/practices/AudioControls';
import { Breadcrumb } from '@/components/layout/PageChrome';
import { ContentCard, SaveButton } from '@/components/ui/cards';
import { Icon } from '@/components/ui/Icon';
import { Button, Notice, Tag, WaveArt } from '@/components/ui/primitives';
import { CONTENT_FORMATS, contents, getContent } from '@/data/contents';
import { getPlace } from '@/data/places';
import { getPractice } from '@/data/practices';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return contents.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getContent((await params).slug);
  return { title: c?.title ?? 'Conteúdo', description: c?.excerpt };
}

const date = (iso: string) => new Intl.DateTimeFormat('pt-BR', { dateStyle: 'long' }).format(new Date(`${iso}T12:00:00`));

export default async function ContentPage({ params }: Props) {
  const c = getContent((await params).slug);
  if (!c) notFound();
  const practice = c.relatedPractice ? getPractice(c.relatedPractice) : undefined;
  const points = (c.relatedPoints ?? []).map(getPlace).filter((p): p is NonNullable<ReturnType<typeof getPlace>> => Boolean(p));
  const related = contents.filter((x) => x.id !== c.id && (x.category === c.category || x.tags.some((t) => c.tags.includes(t)))).slice(0, 3);

  return (
    <article className="pg-wrap pg-page" style={{ paddingTop: 'var(--space-10)' }}>
      <div className="pg-stack">
        <Breadcrumb items={[{ label: 'Conteúdos', href: '/conteudos' }, { label: c.title }]} />
        <header className="ct-hero">
          <div className="dz-tags-row">
            <Tag tone="river">{CONTENT_FORMATS[c.type]}</Tag>
            <Tag>{c.category}</Tag>
          </div>
          <h1 className="pg-h1 pg-h1-inner">{c.title}</h1>
          <p className="pg-lead">{c.subtitle}</p>
          <p className="ct-meta">
            <span>{c.author}</span>
            <span>{date(c.publishedAt)}</span>
            <span><Icon name="clock" size={15} /> {c.durationLabel}</span>
          </p>
          <div className="ct-actions">
            <SaveButton kind="content" id={c.id} label={c.title} />
            <ShareButton title={c.title} />
          </div>
        </header>
        <div className="ct-cover" aria-hidden="true">
          <WaveArt tone={c.tone} sun={c.sun} />
        </div>
      </div>

      {c.type === 'audio' ? <AudioPlayer src={contentAudioSrc(c.slug)} label="Ouvir este conteúdo" /> : null}

      <Blocks blocks={c.body} />

      {c.checklist ? <Checklist items={c.checklist} /> : null}
      {c.quiz ? <Quiz questions={c.quiz} /> : null}

      {c.transcript ? (
        <section className="ct-transcript" aria-labelledby="transc">
          <h2 id="transc" className="pg-h3">Transcrição</h2>
          <p className="pg-prose" style={{ marginTop: 12 }}>{c.transcript}</p>
        </section>
      ) : null}

      {practice ? (
        <div className="ct-actions">
          <Button variant="primary" icon="play" href={`/pausar-agora/${practice.slug}`}>
            Fazer a prática: {practice.title}
          </Button>
        </div>
      ) : null}

      {points.length ? (
        <section aria-labelledby="pts">
          <h2 id="pts" className="pg-h3" style={{ marginBottom: 12 }}>Lugares do mapa</h2>
          <ul className="pg-prose">
            {points.map((p) => (
              <li key={p.id}><Link href={`/mapa/${p.slug}`} className="dz-link">{p.name}</Link> — {p.city} ({p.uf})</li>
            ))}
          </ul>
        </section>
      ) : null}

      {c.health ? (
        <Notice tone="health" title="Aviso de saúde">
          Este conteúdo é informativo e não substitui atendimento médico, psicológico, de emergência ou os canais institucionais adequados. Se precisar, procure apoio.
        </Notice>
      ) : null}
      <p className="dz-caption dz-muted">Texto de exemplo elaborado para o protótipo. A revisão editorial e, quando pertinente, a revisão por profissionais de saúde dependem de validação institucional.</p>

      {related.length ? (
        <section aria-labelledby="rel">
          <h2 id="rel" className="pg-h2" style={{ marginBottom: 24 }}>Para continuar</h2>
          <div className="pg-grid3">
            {related.map((r) => (
              <ContentCard key={r.id} type={CONTENT_FORMATS[r.type]} editoria={r.category} title={r.title} duration={r.durationLabel} tone={r.tone} sun={r.sun} href={`/conteudos/${r.slug}`} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
