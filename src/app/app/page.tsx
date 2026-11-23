import type { Metadata } from 'next';
import Link from 'next/link';
import { AppWelcome } from '@/components/app/AppWelcome';
import { HeroArt } from '@/components/layout/HeroArt';
import { Greeting } from '@/components/app/Greeting';
import { PlaceCard } from '@/components/map/PlaceCard';
import { DayPause } from '@/components/practices/DayPause';
import { ContentCard } from '@/components/ui/cards';
import { Icon } from '@/components/ui/Icon';
import { NeedChoice } from '@/components/ui/primitives';
import { CONTENT_FORMATS, contents } from '@/data/contents';
import { getPlace } from '@/data/places';

export const metadata: Metadata = { title: 'App' };

const QUICK: { href: string; icon: string; title: string; hint: string; tone: string }[] = [
  { href: '/descarregar-a-mente', icon: 'brain', title: 'Descarregar a mente', hint: 'Escreva sem se cobrar', tone: 'terra' },
  { href: '/jogar-e-focar', icon: 'puzzle', title: 'Jogar e focar', hint: '1 a 5 min, sem pontos', tone: 'forest' },
  { href: '/praticas-gratuitas', icon: 'heart', title: 'Práticas gratuitas', hint: 'Onde praticar de graça', tone: 'river' },
  { href: '/sala-de-bem-estar', icon: 'armchair', title: 'Sala de Bem-Estar', hint: 'Reserve um tempo', tone: 'primary' },
];

export default function AppHome() {
  const place = getPlace('parque-municipal-ponte-dos-bilhares')!;
  const featured = contents.filter((c) => c.isFeatured).slice(0, 4);
  return (
    <div className="app-home">
      <AppWelcome />
      <div className="app-arch" aria-hidden="true">
        <HeroArt />
      </div>
      <header className="app-hello">
        <p className="app-hello-greet">
          <Greeting />.
        </p>
        <h1 className="app-hello-title">Como está o seu ritmo hoje?</h1>
        <p className="app-hello-sign">Seu tempo também importa.</p>
      </header>

      <ul className="hm-needs" aria-label="Escolha pela sua necessidade">
        <li>
          <NeedChoice icon="timer" title="Estou sem tempo" hint="Uma prática de 1 minuto" tone="river" href="/pausar-agora/pausa-visual" />
        </li>
        <li>
          <NeedChoice icon="hand" title="Estou ansioso(a)" hint="Grounding 5-4-3-2-1" tone="forest" href="/pausar-agora/grounding-5-4-3-2-1" />
        </li>
        <li>
          <NeedChoice icon="brain" title="Estou sobrecarregado(a)" hint="Descarregar a mente" tone="terra" href="/descarregar-a-mente" />
        </li>
        <li>
          <NeedChoice icon="heart" title="Quero me cuidar" hint="Todas as práticas" tone="primary" href="/pausar-agora" />
        </li>
      </ul>

      <section className="app-block" aria-labelledby="app-day">
        <h2 id="app-day" className="app-h">Pausa do dia</h2>
        <DayPause />
      </section>

      <section className="app-block" aria-labelledby="app-quick">
        <h2 id="app-quick" className="app-h">Explorar</h2>
        <ul className="app-grid">
          {QUICK.map((q) => (
            <li key={q.href}>
              <Link href={q.href} className={`app-tile app-tile-${q.tone}`}>
                <span className="app-tile-icon"><Icon name={q.icon} size={24} /></span>
                <span className="app-tile-title">{q.title}</span>
                <span className="app-tile-hint">{q.hint}</span>
              </Link>
            </li>
          ))}
        </ul>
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
        <ul className="app-rail" aria-label="Conteúdos em destaque">
          {featured.map((c) => (
            <li key={c.id}>
              <ContentCard type={CONTENT_FORMATS[c.type]} editoria={c.category} title={c.title} duration={c.durationLabel} tone={c.tone} sun={c.sun} href={`/conteudos/${c.slug}`} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
