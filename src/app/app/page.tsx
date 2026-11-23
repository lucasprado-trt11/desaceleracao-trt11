import type { Metadata } from 'next';
import Link from 'next/link';
import { AppWelcome } from '@/components/app/AppWelcome';
import { Greeting } from '@/components/app/Greeting';
import { IndexList } from '@/components/layout/IndexList';
import { RiverScene } from '@/components/layout/RiverScene';
import { Sentence } from '@/components/layout/Sentence';
import { PlaceCard } from '@/components/map/PlaceCard';
import { DayPause } from '@/components/practices/DayPause';
import { CONTENT_FORMATS, contents } from '@/data/contents';
import { getPlace } from '@/data/places';

export const metadata: Metadata = { title: 'App' };

export default function AppHome() {
  const place = getPlace('parque-municipal-ponte-dos-bilhares')!;
  const featured = contents.filter((c) => c.isFeatured).slice(0, 3);
  return (
    <div className="app-home">
      <AppWelcome />
      <div className="app-scene" aria-hidden="true">
        <RiverScene />
      </div>
      <header className="app-hello">
        <p className="app-hello-greet">
          <Greeting />.
        </p>
        <h1 className="app-hello-title">
          Como está o seu <em>ritmo</em> hoje?
        </h1>
        <p className="app-hello-sign">Seu tempo também importa.</p>
      </header>

      <Sentence />

      <section className="app-deep" aria-labelledby="app-day">
        <h2 id="app-day" className="dz-sr">Pausa do dia</h2>
        <DayPause />
      </section>

      <section className="app-block" aria-labelledby="app-quick">
        <h2 id="app-quick" className="app-h">Explorar</h2>
        <IndexList
          label="Explorar"
          items={[
            { title: 'Descarregar a mente', sub: 'Escreva sem se cobrar', href: '/descarregar-a-mente' },
            { title: 'Jogar e focar', sub: '1 a 5 min, sem pontos', href: '/jogar-e-focar' },
            { title: 'Práticas gratuitas', sub: 'Onde praticar de graça', href: '/praticas-gratuitas' },
            { title: 'Pausas energizantes', sub: 'Ideias para mexer o corpo', href: '/pausas-energizantes' },
            { title: 'Sala de Bem-Estar', sub: 'Reserve um tempo', href: '/sala-de-bem-estar' },
          ]}
        />
      </section>

      <section className="app-block" aria-labelledby="app-place">
        <div className="app-h-row">
          <h2 id="app-place" className="app-h">Um lugar para respirar</h2>
          <Link href="/mapa" className="pg-link">Ver mapa</Link>
        </div>
        <PlaceCard place={place} />
      </section>

      <section className="app-block" aria-labelledby="app-cont">
        <div className="app-h-row">
          <h2 id="app-cont" className="app-h">Para ler e ouvir</h2>
          <Link href="/conteudos" className="pg-link">Ver todos</Link>
        </div>
        <IndexList
          label="Conteúdos em destaque"
          items={featured.map((c) => ({ title: c.title, sub: c.excerpt, meta: `${CONTENT_FORMATS[c.type]} · ${c.durationLabel}`, href: `/conteudos/${c.slug}` }))}
        />
      </section>
    </div>
  );
}
