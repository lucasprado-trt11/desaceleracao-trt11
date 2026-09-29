import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHead } from '@/components/layout/PageChrome';
import { Tag } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Jogar e focar' };

const GAMES = [
  { slug: 'rio-do-folego', title: 'Rio do Fôlego', text: 'Siga o movimento lento da água: inspire na cheia, expire na vazante. Escolha o padrão e o tempo.', tags: ['1–5 min', 'Som desligado', 'Modo texto'], bg: 'var(--river-soft)' },
  { slug: 'cinco-sentidos', title: 'Cinco Sentidos', text: 'Grounding 5-4-3-2-1, um cartão por vez. Você pode pular etapas e não precisa escrever nada.', tags: ['3 min', 'Privado'], bg: 'var(--moss-light)' },
  { slug: 'organize-as-nuvens', title: 'Organize as Nuvens', text: 'Mova pensamentos para Agora, Depois, Delegar ou Deixar ir, sem pressa e sem pontuação.', tags: ['2–4 min', 'Teclado ou toque'], bg: 'var(--primary-light)' },
];

export default function Jogos() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Jogar e focar" title="Jogos para desacelerar" lead="De 1 a 5 minutos. Sem pontos, sem ranking, sem contagem regressiva estressante e sem punição por errar." />
      <div className="pg-grid3">
        {GAMES.map((g) => (
          <article key={g.slug} className="dz-card hm-game">
            <div className="hm-game-art" style={{ background: g.bg }} aria-hidden="true" />
            <h2 className="dz-card-title">
              <Link className="dz-stretch" href={`/jogar-e-focar/${g.slug}`}>
                {g.title}
              </Link>
            </h2>
            <p className="dz-card-text">{g.text}</p>
            <div className="dz-tags-row">
              {g.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
