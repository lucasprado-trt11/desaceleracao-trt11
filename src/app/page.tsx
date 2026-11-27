import Link from 'next/link';
import type { ReactNode } from 'react';
import { HomeSlots } from '@/components/booking/HomeSlots';
import { IndexList } from '@/components/layout/IndexList';
import { Marquee } from '@/components/layout/Marquee';
import { HomeMotion } from '@/components/home/HomeMotion';
import { Tile } from '@/components/home/Tiles';
import { Sentence } from '@/components/layout/Sentence';
import { DayPause } from '@/components/practices/DayPause';
import { PracticeIndex } from '@/components/practices/PracticeIndex';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/primitives';
import { CONTENT_FORMATS, contents } from '@/data/contents';
import { energizers } from '@/data/energizers';
import { getPlace, places } from '@/data/places';
import { practices } from '@/data/practices';
import { getProgram, programs } from '@/data/programs';

function Label({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="label">
      <span className="label-n">{n}</span>
      {children}
    </p>
  );
}

function Head({ n, over, title, href, link, id }: { n: string; over: string; title: ReactNode; href?: string; link?: string; id: string }) {
  return (
    <header className="head">
      <div>
        <Label n={n}>{over}</Label>
        <h2 id={id} className="mega-sm">
          {title}
        </h2>
      </div>
      {href && link ? (
        <Link href={href} className="head-link">
          {link} <Icon name="arrow-right" size={18} />
        </Link>
      ) : null}
    </header>
  );
}

/** Pequenas peças ilustradas encaixadas no meio da frase (como a imagem inclinada dentro do texto no CALM). */
function InlineArt({ kind }: { kind: 'sun' | 'wave' }) {
  return (
    <span className={`inline-art inline-art-${kind}`} aria-hidden="true">
      <svg viewBox="0 0 120 80" focusable="false" preserveAspectRatio="xMidYMid slice">
        {kind === 'sun' ? (
          <>
            <rect width="120" height="80" fill="var(--primary-light)" />
            <circle cx="60" cy="46" r="22" fill="var(--gold)" />
            <path d="M0 52 C 20 44, 40 60, 60 52 S 100 44, 120 50 L120 80 L0 80 Z" fill="var(--river)" opacity=".85" />
            <path d="M0 64 C 24 56, 44 72, 64 64 S 104 58, 120 62 L120 80 L0 80 Z" fill="var(--primary)" />
          </>
        ) : (
          <>
            <rect width="120" height="80" fill="var(--river-soft)" />
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M0 ${20 + i * 15} C 20 ${8 + i * 15}, 40 ${34 + i * 15}, 60 ${20 + i * 15} S 100 ${8 + i * 15}, 120 ${18 + i * 15}`} fill="none" stroke="var(--river)" strokeWidth="3" opacity={0.35 + i * 0.2} />
            ))}
          </>
        )}
      </svg>
    </span>
  );
}

function MapArt() {
  return (
    <svg className="map-art" viewBox="0 0 1200 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <path className="mp-water" d="M-20 400 C 200 360, 320 450, 560 400 S 900 300, 1240 350" />
      <path className="mp-water2" d="M620 -10 C 600 100, 700 190, 660 280 S 620 390, 650 410" />
      <path className="mp-road" d="M0 150 L 1200 210 M 240 0 L 320 520 M 840 0 L 920 520 M 0 300 L 1200 250" />
      {[[200, 230], [420, 120], [700, 360], [980, 160], [1080, 300], [330, 420]].map(([x, y], i) => (
        <circle key={i} className={i === 2 ? 'mp-pin-on' : 'mp-pin'} cx={x} cy={y} r={i === 2 ? 15 : 10} />
      ))}
    </svg>
  );
}

export default function Home() {
  const featured = contents.filter((c) => c.isFeatured).slice(0, 3);
  const place = getPlace('parque-municipal-ponte-dos-bilhares')!;
  const programItems = ['baby-spa-ubs-aygara-motta-pereira', 'usf-dr-jose-rayol-dos-santos', 'prefeitura-com-voce-acoes-itinerantes', 'instituto-gnostico-de-antropologia-iga-manaus']
    .map((s) => getProgram(s)!)
    .map((p) => ({ title: p.name, sub: p.practices, meta: `${p.city} (${p.uf}) · ${p.free}`, href: `/praticas-gratuitas/${p.slug}`, aside: p.city }));

  return (
    <>
      <HomeMotion />
      <section className="s-night" aria-labelledby="hero-t">
        <span className="night-ghost" aria-hidden="true">
          01:45
        </span>
        <div className="wrap night-in">
          <div className="night-copy">
            <p className="night-chap">
              <span>01</span> Pausar agora
            </p>
            <h1 id="hero-t" className="night-h1">
              Seu tempo também importa
            </h1>
            <p className="night-lead">Escolha um momento para respirar, organizar a mente, recuperar o foco ou encontrar um lugar para desacelerar.</p>
            <div className="night-cta">
              <Button variant="primary" icon="play" href="/pausar-agora">
                Pausar agora
              </Button>
              <Link href="/mapa" className="night-link">
                Ver o mapa <Icon name="arrow-right" size={18} />
              </Link>
            </div>
          </div>
          <div className="night-scene" data-scene data-spread aria-hidden="true">
            <Tile kind="agua" className="t1" />
            <Tile kind="aneis" className="t2" />
            <Tile kind="pedras" className="t3" />
            <Tile kind="pontos" className="t4" />
            <Tile kind="horizonte" className="t5" />
            {practices.slice(0, 3).map((p, i) => (
              <span key={p.id} className={`pcard pc${i + 1}`}>
                <b>{p.durationLabel}</b>
                {p.title}
              </span>
            ))}
          </div>
        </div>
        <p className="night-hint" aria-hidden="true">
          Role para avançar
        </p>
      </section>

      <section className="sheet" data-rise aria-label="Escolha uma pausa pelo tempo que você tem">
        <div className="wrap">
          <div className="sheet-chips" role="list" aria-label="Explore por editoria">
            {[['Pausar agora', '/pausar-agora'], ['Descarregar a mente', '/descarregar-a-mente'], ['Jogar e focar', '/jogar-e-focar'], ['Mapa', '/mapa'], ['Conteúdos', '/conteudos'], ['Agenda', '/agenda']].map(([t, h]) => (
              <Link key={h} href={h} role="listitem" className="chip-link">
                {t}
              </Link>
            ))}
          </div>
          <Head id="dur-t" n="01" over="Pausar agora" title={<>Quanto tempo <em>você</em> tem?</>} href="/pausar-agora" link="Ver todas as práticas" />
          <PracticeIndex />
        </div>
      </section>

      <section className="field field-sand" aria-labelledby="sent-t">
        <div className="wrap">
          <Label n="00">
            <span id="sent-t">Comece por aqui</span>
          </Label>
          <Sentence />
        </div>
      </section>

      <Marquee />

      <section className="field field-deep" aria-labelledby="day-t">
        <div className="wrap">
          <DayPause />
        </div>
      </section>

      <section className="field field-statement" aria-label="Manifesto">
        <div className="wrap">
          <p className="statement">
            Desacelerar não é abandonar a <InlineArt kind="sun" /> ação. É agir com <em>mais presença</em>, <em>clareza</em> e <InlineArt kind="wave" /> cuidado.
          </p>
        </div>
      </section>

      <section className="field field-sand numbers-field" aria-label="O portal em números">
        <div className="wrap">
          <p className="numbers">
            <Link href="/mapa"><b>{places.length}</b> lugares</Link> reais para uma pausa, <Link href="/praticas-gratuitas"><b>{programs.length}</b> registros</Link> de onde praticar de graça, <Link href="/pausar-agora"><b>{practices.length}</b> práticas</Link> guiadas e <Link href="/pausas-energizantes"><b>{energizers.length}</b> pausas</Link> energizantes para o trabalho.
          </p>
        </div>
      </section>

      <section className="field field-sand" aria-labelledby="dump-t">
        <div className="wrap dump">
          <div className="dump-copy">
            <Label n="03">Descarregar a mente</Label>
            <h2 id="dump-t" className="mega-sm">
              O que está ocupando sua <em>mente</em> agora?
            </h2>
            <p className="plain-lead">Escreva sem organizar, sem corrigir e sem se cobrar. Depois, se quiser, separe o que fazer agora, planejar, pedir ajuda ou deixar ir.</p>
            <p className="plain-note">
              <Icon name="lock" size={16} /> Nada é salvo por padrão. O texto não sai do seu navegador e não é analisado.
            </p>
            <Button variant="primary" icon="brain" href="/descarregar-a-mente">
              Começar a escrever
            </Button>
          </div>
          <ul className="notes" aria-hidden="true">
            <li style={{ rotate: '-2deg' }}>Preparar a reunião de quinta <span>planejar</span></li>
            <li style={{ rotate: '1.2deg', marginLeft: '8%' }}>Beber água <span>fazer agora</span></li>
            <li style={{ rotate: '-1deg' }}>Confirmar dado com a secretaria <span>consultar</span></li>
            <li className="notes-gone" style={{ rotate: '2deg', marginLeft: '14%' }}>Resolver tudo hoje <span>deixar ir</span></li>
          </ul>
        </div>
      </section>

      <section className="field field-sand" aria-labelledby="games-t">
        <div className="wrap">
          <Head id="games-t" n="04" over="Jogar e focar" title={<>Jogos para <em>desacelerar</em></>} href="/jogar-e-focar" link="Ver jogos" />
          <IndexList
            label="Jogos"
            items={[
              { title: 'Rio do Fôlego', sub: 'Siga o movimento lento da água: inspire na cheia, expire na vazante.', meta: 'Som desligado por padrão', href: '/jogar-e-focar/rio-do-folego', aside: '1–5 min' },
              { title: 'Cinco Sentidos', sub: 'Um cartão por vez para voltar ao presente. Pule o que não fizer sentido.', meta: 'Privado, sem respostas guardadas', href: '/jogar-e-focar/cinco-sentidos', aside: '3 min' },
              { title: 'Organize as Nuvens', sub: 'Mova pensamentos para Agora, Depois, Delegar ou Deixar ir.', meta: 'Teclado ou toque', href: '/jogar-e-focar/organize-as-nuvens', aside: '2–4 min' },
            ]}
          />
        </div>
      </section>

      <section className="map-band" aria-labelledby="map-t">
        <MapArt />
        <div className="wrap map-band-in">
          <Label n="05">Mapa Desacelera(AÇÃO)</Label>
          <h2 id="map-t" className="mega-sm">
            Tempo, natureza, cultura e <em>respiro</em> perto de você
          </h2>
          <p className="plain-lead">{places.length} lugares em Manaus, Boa Vista e no interior do Amazonas, com mapa real e a fonte de cada informação.</p>
          <p className="map-pick">
            Por exemplo: <Link href={`/mapa/${place.slug}`}>{place.name}</Link>, {place.city} ({place.uf}).
          </p>
          <Button variant="primary" icon="map-pin" href="/mapa">
            Abrir o mapa
          </Button>
        </div>
      </section>

      <section className="field field-sand" aria-labelledby="cont-t">
        <div className="wrap">
          <Head id="cont-t" n="06" over="Conteúdos" title={<>Para ler, ouvir e <em>guardar</em></>} href="/conteudos" link="Todos os conteúdos" />
          <IndexList
            label="Conteúdos em destaque"
            items={featured.map((c) => ({ title: c.title, sub: c.excerpt, meta: `${c.category} · ${c.durationLabel}`, href: `/conteudos/${c.slug}`, aside: CONTENT_FORMATS[c.type] }))}
          />
        </div>
      </section>

      <section className="field field-sand" aria-labelledby="ag-t">
        <div className="wrap">
          <Head id="ag-t" n="07" over="Práticas gratuitas" title={<>Onde praticar <em>de graça</em></>} href="/praticas-gratuitas" link="Ver todas" />
          <IndexList label="Práticas gratuitas em destaque" items={programItems} />
        </div>
      </section>

      <section className="field field-deep" aria-labelledby="room-t">
        <div className="wrap room">
          <div>
            <Label n="08">Sala de Bem-Estar</Label>
            <h2 id="room-t" className="mega-sm">
              Reserve um tempo e um espaço para <em>você</em>.
            </h2>
            <p className="plain-lead">Pausa silenciosa, meditação, descanso breve ou alongamento leve — em horários reservados.</p>
            <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
              <Button variant="primary" icon="calendar-days" href="/sala-de-bem-estar/agendar">
                Agendar sala
              </Button>
              <Button variant="quiet" href="/sala-de-bem-estar#regras">
                Ver regras de uso
              </Button>
            </div>
          </div>
          <HomeSlots />
        </div>
      </section>
    </>
  );
}
