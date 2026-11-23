import Link from 'next/link';
import type { ReactNode } from 'react';
import { HomeSlots } from '@/components/booking/HomeSlots';
import { HeroArt } from '@/components/layout/HeroArt';
import { SectionHead } from '@/components/layout/PageChrome';
import { PlaceCard } from '@/components/map/PlaceCard';
import { ProgramCard } from '@/components/programs/ProgramCard';
import { ContentCard } from '@/components/ui/cards';
import { Icon } from '@/components/ui/Icon';
import { Button, Notice, Tag } from '@/components/ui/primitives';
import { DayPause } from '@/components/practices/DayPause';
import { DurationBrowser } from '@/components/practices/DurationBrowser';
import { CONTENT_FORMATS, contents } from '@/data/contents';
import { energizers } from '@/data/energizers';
import { getPlace, places } from '@/data/places';
import { practices } from '@/data/practices';
import { getProgram, programs } from '@/data/programs';

function MapArt() {
  return (
    <svg className="map-svg" viewBox="0 0 600 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="mp-water" d="M-20 330 C 120 300, 180 380, 320 340 S 520 250, 640 290" />
      <path className="mp-water2" d="M300 -10 C 280 90, 360 160, 330 240 S 300 320, 320 345" />
      <path className="mp-road" d="M0 120 L 600 170 M 140 0 L 190 440 M 420 0 L 470 440 M 0 250 L 600 210" />
      <circle className="mp-pin" cx="120" cy="200" r="11" />
      <circle className="mp-pin" cx="250" cy="110" r="11" />
      <circle className="mp-pin-on" cx="380" cy="300" r="15" />
      <circle className="mp-pin" cx="520" cy="120" r="11" />
      <rect className="mp-pin-i" x="440" y="230" width="22" height="22" rx="6" />
      <circle className="mp-pin" cx="200" cy="380" r="11" />
    </svg>
  );
}

function GameArt({ kind }: { kind: 'rio' | 'sentidos' | 'nuvens' }) {
  return (
    <div className={`game-art game-art-${kind}`}>
      <svg viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true">
        {kind === 'rio' &&
          [0, 1, 2, 3].map((i) => (
            <path key={i} d={`M0 ${52 + i * 20} C 60 ${30 + i * 20}, 110 ${76 + i * 20}, 170 ${52 + i * 20} S 260 ${30 + i * 20}, 300 ${52 + i * 20}`} fill="none" stroke="currentColor" strokeWidth="2.5" opacity={0.25 + i * 0.22} />
          ))}
        {kind === 'sentidos' &&
          [5, 4, 3, 2, 1].map((n, i) => <circle key={n} cx={34 + i * 58} cy="75" r={7 + n * 4.6} fill="currentColor" opacity={0.14 + i * 0.17} />)}
        {kind === 'nuvens' &&
          [[26, 30, 108], [150, 20, 84], [54, 76, 128], [196, 70, 88], [30, 118, 70]].map((c, i) => (
            <rect key={i} x={c[0]} y={c[1]} width={c[2]} height="30" rx="15" fill="currentColor" opacity={i % 2 ? 0.45 : 0.9} />
          ))}
      </svg>
    </div>
  );
}

function Chapter({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section className={`chapter ${className ?? ''}`} aria-labelledby={id}>
      {children}
    </section>
  );
}

const NEEDS = [
  { n: '01', title: 'Estou sem tempo', hint: 'Uma prática de 1 minuto', href: '/pausar-agora/pausa-visual', cls: 'need-a' },
  { n: '02', title: 'Estou ansioso(a)', hint: 'Grounding 5-4-3-2-1 · 3 min', href: '/pausar-agora/grounding-5-4-3-2-1', cls: 'need-b' },
  { n: '03', title: 'Estou sobrecarregado(a)', hint: 'Descarregar a mente', href: '/descarregar-a-mente', cls: 'need-c' },
  { n: '04', title: 'Quero me cuidar', hint: 'Todas as práticas, de 30 s a 15 min', href: '/pausar-agora', cls: 'need-d' },
];

export default function Home() {
  const featured = contents.filter((c) => c.isFeatured).slice(0, 3);
  const place = getPlace('parque-municipal-ponte-dos-bilhares')!;
  const featuredPrograms = ['baby-spa-ubs-aygara-motta-pereira', 'usf-dr-jose-rayol-dos-santos'].map((s) => getProgram(s)!);
  const stats = [
    { n: places.length, label: 'lugares reais para uma pausa, com mapa e fonte', href: '/mapa' },
    { n: programs.length, label: 'registros de onde praticar de graça', href: '/praticas-gratuitas' },
    { n: practices.length, label: 'práticas guiadas, várias com áudio', href: '/pausar-agora' },
    { n: energizers.length, label: 'pausas energizantes para o trabalho', href: '/pausas-energizantes' },
  ];

  return (
    <>
      <section className="hero" aria-labelledby="hero-t">
        <div className="pg-wrap hero-in">
          <div className="hero-copy">
            <p className="hero-kicker">Seu tempo também importa</p>
            <h1 id="hero-t" className="hero-title">
              Como está o seu <em>ritmo</em> hoje?
            </h1>
            <p className="hero-lead">Escolha um momento para respirar, organizar a mente, recuperar o foco ou encontrar um lugar para desacelerar.</p>
            <div className="hero-ctas">
              <Button variant="primary" size="lg" icon="wind" href="/pausar-agora">
                Pausar agora
              </Button>
              <Link className="hero-link" href="/descarregar-a-mente">
                Descarregar a mente <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          </div>
          <div className="hero-arch">
            <HeroArt />
          </div>
        </div>
      </section>

      <div className="pg-wrap">
        <section className="chapter chapter-tight" aria-label="Escolha pela sua necessidade">
          <ul className="need-bento">
            {NEEDS.map((x) => (
              <li key={x.n} className={`need ${x.cls}`}>
                <Link href={x.href} className="need-link">
                  <span className="need-n">{x.n}</span>
                  <span className="need-t">{x.title}</span>
                  <span className="need-h">{x.hint}</span>
                  <span className="need-go" aria-hidden="true">
                    <Icon name="arrow-right" size={22} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="chapter-dark" aria-labelledby="day-t">
        <div className="pg-wrap">
          <DayPause />
        </div>
      </section>

      <div className="pg-wrap">
        <Chapter id="dur-t" className="hm-fan">
          <SectionHead n="02" id="dur-t" over="Pausar agora" title="Quanto tempo você tem?" sub="Práticas de 30 segundos a 15 minutos, pensadas para fazer sentado(a), em silêncio e sem fones." link="Ver todas as práticas" href="/pausar-agora" />
          <DurationBrowser />
        </Chapter>

        <section className="stats" aria-label="O portal em números">
          <ul>
            {stats.map((s) => (
              <li key={s.label}>
                <Link href={s.href} className="stat">
                  <span className="stat-n">{s.n}</span>
                  <span className="stat-l">{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <Chapter id="dump-t">
          <div className="hm-dump">
            <div className="hm-dump-art" aria-hidden="true">
              <div className="hm-note" style={{ rotate: '-2deg' }}>Preparar a reunião de quinta<span className="k">Planejar</span></div>
              <div className="hm-note" style={{ rotate: '1.5deg', marginLeft: 18 }}>Beber água<span className="k">Fazer agora</span></div>
              <div className="hm-note" style={{ rotate: '-1deg' }}>Confirmar dado com a secretaria<span className="k">Consultar</span></div>
              <div className="hm-note" style={{ rotate: '2.5deg', marginLeft: 28 }}>Resolver tudo hoje<span className="k">Deixar ir</span></div>
            </div>
            <div className="dump-copy">
              <p className="pg-over" style={{ color: 'var(--terra-ink)' }}>
                <span className="pg-idx">03</span>Descarregar a mente
              </p>
              <h2 id="dump-t" className="pg-h2">O que está ocupando sua <em>mente</em> agora?</h2>
              <p className="pg-lead">Escreva sem organizar, sem corrigir e sem se cobrar. Depois, se quiser, separe o que fazer agora, planejar, pedir ajuda ou deixar ir.</p>
              <Notice tone="privacy" title="Nada é salvo por padrão">O texto não sai do seu navegador e não é analisado.</Notice>
              <Button variant="primary" icon="brain" href="/descarregar-a-mente">Começar a escrever</Button>
            </div>
          </div>
        </Chapter>

        <Chapter id="games-t" className="hm-games">
          <SectionHead n="04" id="games-t" over="Jogar e focar" title="Jogos para desacelerar" sub="De 1 a 5 minutos. Sem pontos, sem ranking, sem pressa." link="Ver jogos" href="/jogar-e-focar" />
          <div className="games">
            <article className="game game-rio">
              <GameArt kind="rio" />
              <h3 className="game-t"><Link className="dz-stretch" href="/jogar-e-focar/rio-do-folego">Rio do Fôlego</Link></h3>
              <p className="game-p">Siga o movimento lento da água: inspire na cheia, expire na vazante.</p>
              <div className="dz-tags-row"><Tag>1–5 min</Tag><Tag>Som desligado</Tag></div>
            </article>
            <article className="game game-sentidos">
              <GameArt kind="sentidos" />
              <h3 className="game-t"><Link className="dz-stretch" href="/jogar-e-focar/cinco-sentidos">Cinco Sentidos</Link></h3>
              <p className="game-p">Um cartão por vez para voltar ao presente. Pule o que não fizer sentido.</p>
              <div className="dz-tags-row"><Tag>3 min</Tag><Tag>Privado</Tag></div>
            </article>
            <article className="game game-nuvens">
              <GameArt kind="nuvens" />
              <h3 className="game-t"><Link className="dz-stretch" href="/jogar-e-focar/organize-as-nuvens">Organize as Nuvens</Link></h3>
              <p className="game-p">Mova pensamentos para Agora, Depois, Delegar ou Deixar ir.</p>
              <div className="dz-tags-row"><Tag>2–4 min</Tag><Tag>Teclado ou toque</Tag></div>
            </article>
          </div>
        </Chapter>

        <Chapter id="map-t">
          <SectionHead n="05" id="map-t" over="Mapa Desacelera(AÇÃO)" title="Tempo, natureza, cultura e respiro perto de você" sub={`${places.length} lugares em Manaus, Boa Vista e no interior do Amazonas, com mapa real e a fonte de cada informação.`} link="Abrir o mapa" href="/mapa" />
          <div className="hm-map">
            <div className="hm-map-canvas">
              <MapArt />
              <div className="hm-map-chips">
                <Tag tone="forest" icon="map-pin">Manaus</Tag>
                <Tag>Ao ar livre</Tag>
                <Tag>Até 15 min</Tag>
              </div>
            </div>
            <div className="hm-map-side">
              <PlaceCard place={place} />
            </div>
          </div>
        </Chapter>

        <Chapter id="cont-t">
          <SectionHead n="06" id="cont-t" over="Conteúdos" title="Para ler, ouvir e guardar" link="Todos os conteúdos" href="/conteudos" />
          <div className="pg-grid3">
            {featured.map((c) => (
              <ContentCard key={c.id} type={CONTENT_FORMATS[c.type]} editoria={c.category} title={c.title} duration={c.durationLabel} tone={c.tone} sun={c.sun} href={`/conteudos/${c.slug}`} />
            ))}
          </div>
        </Chapter>

        <Chapter id="ag-t">
          <SectionHead n="07" id="ag-t" over="Práticas gratuitas" title="Onde praticar de graça" sub="Programas e unidades do SUS com práticas integrativas, com fonte e status de verificação." link="Ver todas" href="/praticas-gratuitas" />
          <ul className="pg-grid2 mp-cards">
            {featuredPrograms.map((p) => (
              <li key={p.id}>
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
        </Chapter>

        <Chapter id="room-t">
          <div className="pg-band hm-room">
            <div className="hm-room-copy">
              <p className="pg-over" style={{ color: 'var(--primary)' }}>
                <span className="pg-idx">08</span>Sala de Bem-Estar
              </p>
              <h2 id="room-t" className="pg-h2">Reserve um tempo e um espaço para <em>você</em>.</h2>
              <p className="pg-lead" style={{ color: 'var(--ink)' }}>Pausa silenciosa, meditação, descanso breve ou alongamento leve — em horários reservados.</p>
              <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
                <Button variant="primary" icon="calendar-days" href="/sala-de-bem-estar/agendar">Agendar sala</Button>
                <Button variant="quiet" href="/sala-de-bem-estar#regras">Ver regras de uso</Button>
              </div>
            </div>
            <HomeSlots />
          </div>
        </Chapter>

        <section className="manifesto">
          <p className="hm-manifest">
            Desacelerar não é abandonar a ação. É agir com <em>mais presença, clareza e cuidado.</em>
          </p>
        </section>
      </div>
    </>
  );
}
