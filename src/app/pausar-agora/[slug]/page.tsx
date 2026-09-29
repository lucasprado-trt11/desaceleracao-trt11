import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/layout/PageChrome';
import { PracticePlayer } from '@/components/practices/PracticePlayer';
import { Notice, Tag } from '@/components/ui/primitives';
import { CONTEXT_SHORT, getPractice, practices } from '@/data/practices';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return practices.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPractice((await params).slug);
  return { title: p?.title ?? 'Prática', description: p?.shortDescription };
}

export default async function PracticePage({ params }: Props) {
  const practice = getPractice((await params).slug);
  if (!practice) notFound();
  return (
    <div className="pg-wrap pr">
      <div className="pr-info">
        <Breadcrumb items={[{ label: 'Pausar agora', href: '/pausar-agora' }, { label: practice.title }]} />
        <div className="dz-tags-row">
          <Tag tone="river" icon="clock">
            {practice.durationLabel}
          </Tag>
          {practice.contexts.map((c) => (
            <Tag key={c}>{CONTEXT_SHORT[c]}</Tag>
          ))}
        </div>
        <h1 className="pg-h1 pg-h1-inner">{practice.title}</h1>
        <p className="pg-lead">{practice.shortDescription}</p>
        <h2 className="dz-card-title" id="como-fazer">
          Como fazer
        </h2>
        <ol className="pr-steps">
          {practice.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <Notice tone="health">
          Se sentir tontura ou desconforto, volte à respiração natural e pare. Esta prática é um recurso de pausa e não substitui atendimento profissional.
        </Notice>
        <p className="dz-caption dz-muted">Nada aqui registra ou mede o seu desempenho. Você pode retomar quando quiser.</p>
        {practice.slug === 'caminhada-consciente' ? <Notice tone="warning">O trajeto é de sua escolha. Mantenha atenção ao ambiente e ao trânsito durante a caminhada.</Notice> : null}
      </div>
      <PracticePlayer practice={practice} />
    </div>
  );
}
