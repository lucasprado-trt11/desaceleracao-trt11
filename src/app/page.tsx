import Link from 'next/link';
import type { ReactNode } from 'react';
import { HomeSlots } from '@/components/booking/HomeSlots';
import { RiverLines } from '@/components/layout/RiverLines';
import { SectionHead } from '@/components/layout/PageChrome';
import { PlaceCard } from '@/components/map/PlaceCard';
import { ProgramCard } from '@/components/programs/ProgramCard';
import { ContentCard } from '@/components/ui/cards';
import { Button, NeedChoice, Notice, Tag } from '@/components/ui/primitives';
import { DayPause } from '@/components/practices/DayPause';
import { DurationBrowser } from '@/components/practices/DurationBrowser';
import { CONTENT_FORMATS, contents } from '@/data/contents';
import { getPlace } from '@/data/places';
import { getProgram } from '@/data/programs';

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

function GameArt({ kind, bg }: { kind: 'rio' | 'sentidos' | 'nuvens'; bg: string }) {
  return (
    <div className="hm-game-art">
      <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
        <rect width="300" height="120" fill={bg} />
        {kind === 'rio' &&
          [0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${50 + i * 18} C 60 ${30 + i * 18}, 110 ${70 + i * 18}, 170 ${50 + i * 18} S 260 ${30 + i * 18}, 300 ${50 + i * 18}`} fill="none" stroke="var(--river)" strokeWidth="3" opacity={0.35 + i * 0.25} />
          ))}
        {kind === 'sentidos' &&
          [5, 4, 3, 2, 1].map((n, i) => <circle key={n} cx={40 + i * 55} cy="60" r={8 + n * 3.4} fill="var(--forest)" opacity={0.18 + i * 0.16} />)}
        {kind === 'nuvens' &&
          [[30, 30, 90], [140, 22, 70], [60, 70, 110], [190, 64, 80]].map((c, i) => (
            <rect key={i} x={c[0]} y={c[1]} width={c[2]} height="30" rx="15" fill={i % 2 ? 'var(--primary)' : 'var(--cream)'} opacity={i % 2 ? 0.5 : 1} />
          ))}
      </svg>
    </div>
  );
}

function Section({ id, className, children }: { id: string; className?: string; children: ReactNode }) {
  return (
    <section className={`pg-section ${className ?? ''}`} aria-labelledby={id}>
      {children}
    </section>
  );
}

export default function Home() {
  const featured = contents.filter((c) => c.isFeatured).slice(0, 3);
  const place = getPlace('parque-municipal-ponte-dos-bilhares')!;
  const featuredPrograms = ['baby-spa-ubs-aygara-motta-pereira', 'usf-dr-jose-rayol-dos-santos'].map((s) => getProgram(s)!);

  return (
    <>
      <section className="hm-hero" aria-labelledby="hero-t">
        <RiverLines />
        <div className="pg-wrap hm-hero-in">
          <div className="hm-hero-copy">
            <p className="hm-sign">Seu tempo também importa.</p>
            <h1 id="hero-t" className="pg-h1">
              Como está o seu ritmo hoje?
            </h1>
            <p className="pg-lead">Escolha um momento para respirar, organizar a mente, recuperar o foco ou encontrar um lugar para desacelerar.</p>
          </div>
          <ul className="hm-needs" aria-label="Escolha pela sua necessidade">
            <li>
              <NeedChoice icon="timer" title="Estou sem tempo" hint="Uma prática de 1 minuto" tone="river" href="/pausar-agora/pausa-visual" />
            </li>
            <li>
              <NeedChoice icon="hand" title="Estou ansioso(a)" hint="Grounding 5-4-3-2-1 · 3 min" tone="forest" href="/pausar-agora/grounding-5-4-3-2-1" />
            </li>
            <li>
              <NeedChoice icon="brain" title="Estou sobrecarregado(a)" hint="Descarregar a mente" tone="terra" href="/descarregar-a-mente" />
            </li>
            <li>
              <NeedChoice icon="heart" title="Quero me cuidar" hint="Todas as práticas" tone="primary" href="/pausar-agora" />
            </li>
          </ul>
        </div>
      </section>

      <div className="pg-wrap">
        <Section id="day-t">
          <DayPause />
        </Section>

        <Section id="dur-t">
          <SectionHead id="dur-t" over="Pausar agora" title="Quanto tempo você tem?" sub="Práticas de 30 segundos a 15 minutos, pensadas para fazer sentado(a), em silêncio e sem fones." link="Ver todas as práticas" href="/pausar-agora" />
          <DurationBrowser />
        </Section>

        <Section id="dump-t">
          <div className="hm-dump">
            <div className="hm-dump-art" aria-hidden="true">
              <div className="hm-note">Preparar a reunião de quinta<span className="k">Planejar</span></div>
              <div className="hm-note">Beber água<span className="k">Fazer agora</span></div>
              <div className="hm-note">Confirmar dado com a secretaria<span className="k">Consultar</span></div>
              <div className="hm-note">Resolver tudo hoje<span className="k">Deixar ir</span></div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'flex-start' }}>
              <p className="pg-over" style={{ color: 'var(--terra-ink)' }}>Descarregar a mente</p>
              <h2 id="dump-t" className="pg-h2">O que está ocupando sua mente agora?</h2>
              <p className="pg-lead">Escreva sem organizar, sem corrigir e sem se cobrar. Depois, se quiser, separe o que fazer agora, planejar, pedir ajuda ou deixar ir.</p>
              <Notice tone="privacy" title="Nada é salvo por padrão">O texto não sai do seu navegador e não é analisado.</Notice>
              <Button variant="primary" icon="brain" href="/descarregar-a-mente">Começar a escrever</Button>
            </div>
          </div>
        </Section>

        <Section id="games-t" className="hm-games">
          <SectionHead id="games-t" over="Jogar e focar" title="Jogos para desacelerar" sub="De 1 a 5 minutos. Sem pontos, sem ranking, sem pressa." link="Ver jogos" href="/jogar-e-focar" />
          <div className="pg-grid3">
            <article className="dz-card hm-game">
              <GameArt kind="rio" bg="var(--river-soft)" />
              <h3 className="dz-card-title"><Link className="dz-stretch" href="/jogar-e-focar/rio-do-folego">Rio do Fôlego</Link></h3>
              <p className="dz-card-text">Siga o movimento lento da água: inspire na cheia, expire na vazante.</p>
              <div className="dz-tags-row"><Tag>1–5 min</Tag><Tag>Som desligado</Tag></div>
            </article>
            <article className="dz-card hm-game">
              <GameArt kind="sentidos" bg="var(--moss-light)" />
              <h3 className="dz-card-title"><Link className="dz-stretch" href="/jogar-e-focar/cinco-sentidos">Cinco Sentidos</Link></h3>
              <p className="dz-card-text">Um cartão por vez para voltar ao presente. Pule o que não fizer sentido.</p>
              <div className="dz-tags-row"><Tag>3 min</Tag><Tag>Privado</Tag></div>
            </article>
            <article className="dz-card hm-game">
              <GameArt kind="nuvens" bg="var(--primary-light)" />
              <h3 className="dz-card-title"><Link className="dz-stretch" href="/jogar-e-focar/organize-as-nuvens">Organize as Nuvens</Link></h3>
              <p className="dz-card-text">Mova pensamentos para Agora, Depois, Delegar ou Deixar ir.</p>
              <div className="dz-tags-row"><Tag>2–4 min</Tag><Tag>Teclado ou toque</Tag></div>
            </article>
          </div>
        </Section>

        <Section id="map-t">
          <SectionHead id="map-t" over="Mapa Desacelera(AÇÃO)" title="Tempo, natureza, cultura e respiro perto de você" sub="124 lugares em Manaus, Boa Vista e no interior do Amazonas, com mapa real e a fonte de cada informação." link="Abrir o mapa" href="/mapa" />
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
        </Section>

        <Section id="cont-t">
          <SectionHead id="cont-t" over="Conteúdos" title="Para ler, ouvir e guardar" link="Todos os conteúdos" href="/conteudos" />
          <div className="pg-grid3">
            {featured.map((c) => (
              <ContentCard key={c.id} type={CONTENT_FORMATS[c.type]} editoria={c.category} title={c.title} duration={c.durationLabel} tone={c.tone} sun={c.sun} href={`/conteudos/${c.slug}`} />
            ))}
          </div>
        </Section>

        <Section id="ag-t">
          <SectionHead id="ag-t" over="Práticas gratuitas" title="Onde praticar de graça" sub="Programas e unidades do SUS com práticas integrativas, com fonte e status de verificação." link="Ver todas" href="/praticas-gratuitas" />
          <ul className="pg-grid2 mp-cards">
            {featuredPrograms.map((p) => (
              <li key={p.id}>
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
        </Section>

        <Section id="room-t">
          <div className="pg-band hm-room">
            <div className="hm-room-copy">
              <p className="pg-over" style={{ color: 'var(--primary)' }}>Sala de Bem-Estar</p>
              <h2 id="room-t" className="pg-h2">Reserve um tempo e um espaço para você.</h2>
              <p className="pg-lead" style={{ color: 'var(--ink)' }}>Pausa silenciosa, meditação, descanso breve ou alongamento leve — em horários reservados.</p>
              <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
                <Button variant="primary" icon="calendar-days" href="/sala-de-bem-estar/agendar">Agendar sala</Button>
                <Button variant="quiet" href="/sala-de-bem-estar#regras">Ver regras de uso</Button>
              </div>
            </div>
            <HomeSlots />
          </div>
        </Section>

        <section className="pg-section">
          <p className="hm-manifest">
            Desacelerar não é abandonar a ação. É agir com <em>mais presença, clareza e cuidado.</em>
          </p>
        </section>
      </div>
    </>
  );
}
