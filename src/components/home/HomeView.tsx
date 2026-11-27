import Link from 'next/link';
import { HomeMotion } from '@/components/home/HomeMotion';
import { RoomSlots } from '@/components/home/RoomSlots';
import { Tile, TileWide, type TileKind } from '@/components/home/Tiles';
import { EDITORIAS_HOME } from '@/data/contents';
import { places } from '@/data/places';
import { getPractice } from '@/data/practices';

/** Quatro pausas reais, da mais curta à mais longa, com a peça de cada uma. */
const ROWS: { slug: string; art: TileKind }[] = [
  { slug: 'relaxar-mandibula-e-maos', art: 'horizonte' },
  { slug: 'pausa-visual', art: 'agua' },
  { slug: 'grounding-5-4-3-2-1', art: 'pontos' },
  { slug: 'caminhada-consciente', art: 'pedras' },
];

const NEEDS_NAV: { label: string; href: string; main?: boolean }[] = [
  { label: 'Estou sem tempo · 1 min', href: '/pausar-agora/pausa-visual', main: true },
  { label: 'Estou ansioso(a)', href: '/pausar-agora/respiracao-4-7-8' },
  { label: 'Estou sobrecarregado(a)', href: '/descarregar-a-mente' },
  { label: 'Quero me cuidar', href: '/conteudos?editoria=Corpo%20presente' },
];

function Corners({ left, n }: { left: string; n: string }) {
  return (
    <div className="corners">
      <span>{left}</span>
      <span>Capítulo {n}</span>
    </div>
  );
}

/** Início do portal (desktop e celular), conforme o canvas "Direção Grail". */
export function HomeView() {
  return (
    <>
      <HomeMotion />

      {/* HERO */}
      <section id="topo" className="g-hero" aria-labelledby="h-hero">
        <h1 id="h-hero" className="g-h1">
          Como está o seu ritmo hoje?
        </h1>

        <div className="hero-scene" aria-hidden="true">
          <div className="hero-stage" data-scene>
            <Tile kind="agua" className="ht ht-agua float1" />
            <Tile kind="pontos" className="ht ht-pontos float2" />
            <div className="pcard pc-1 float3">
              <p className="pcard-k">Respirar · 2 min</p>
              <p className="pcard-t">Inspire por quatro tempos. Expire por seis.</p>
              <p className="pcard-s">Sentado(a), em silêncio, sem fones.</p>
            </div>
            <div className="pcard pc-2 float1">
              <p className="pcard-k">Presença · 3 min</p>
              <p className="pcard-t">Cinco coisas que você vê agora. Quatro que você toca.</p>
              <p className="pcard-s">Pule o que não fizer sentido.</p>
            </div>
            <div className="pcard pc-3 float2">
              <p className="pcard-k">Corpo presente · 1 min</p>
              <p className="pcard-t">Solte a mandíbula. Abra as mãos.</p>
              <p className="pcard-s">Silenciosa, em qualquer lugar.</p>
            </div>
            <Tile kind="aneis" className="ht ht-aneis float3" />
            <Tile kind="pedras" className="ht ht-pedras float1" />
            <Tile kind="horizonte" className="ht ht-horizonte float2" />
          </div>
        </div>

        <nav aria-label="Escolha pela sua necessidade" className="needs">
          {NEEDS_NAV.map((n) => (
            <Link key={n.label} href={n.href} className={n.main ? 'need need-main' : 'need'}>
              {n.label}
            </Link>
          ))}
        </nav>
      </section>

      {/* CAPÍTULO 01 */}
      <section className="g-c1" aria-labelledby="h-c1">
        <Corners left="Sobre o ritmo" n="01" />
        <h2 id="h-c1" className="g-h2 g-h2-96">
          Tudo urgente. Nada respira.
        </h2>
        <p className="c1-text">
          A semana passa em blocos de tarefas, mensagens e prazos. Nem tudo precisa ser resolvido neste instante. Uma pausa também pode ser uma ação.
        </p>
        <Link href="/descarregar-a-mente" className="c1-card" aria-label="Descarregar a mente: o que está ocupando sua mente agora?">
          <span className="pcard-k">Descarregar a mente</span>
          <span className="c1-card-t">O que está ocupando sua mente agora?</span>
        </Link>
      </section>

      {/* CAPÍTULO 02 */}
      <section className="g-c2" aria-labelledby="h-c2">
        <span className="blob blob-a" aria-hidden="true" />
        <span className="blob blob-b" aria-hidden="true" />
        <Corners left="Pausar agora" n="02" />
        <h2 id="h-c2" className="g-h2 g-h2-104">
          Pausa iniciada.
          <br />
          Sem cronômetro vermelho.
        </h2>
        <p className="ghost" aria-hidden="true">
          01:45
        </p>
        <div className="phone" aria-hidden="true">
          <div className="phone-screen">
            <p className="phone-k">Respiração 4–6</p>
            <div className="orb">
              <span className="orb-ring" />
              <span className="orb-fill" />
              <span className="orb-word">Expire</span>
            </div>
            <p className="phone-s">Devagar, contando até seis.</p>
            <div className="phone-btns">
              <span className="phone-b1">Pausar</span>
              <span className="phone-b2">Encerrar</span>
            </div>
          </div>
        </div>
        <div className="c2-notes">
          <p>Escolha o formato que couber no momento: texto, animação ou áudio. Tudo funciona em silêncio.</p>
          <p>Ao terminar: “Você fez uma pausa. Retome quando estiver pronto(a).” Sem pontos, sem sequência.</p>
        </div>
      </section>

      {/* CAPÍTULO 03: a folha de areia sobe */}
      <section className="g-c3" aria-labelledby="h-c3">
        <div className="sheet" data-rise>
          <Corners left="Pausas por duração" n="03" />
          <h2 id="h-c3" className="g-h2 g-h2-88 g-navy">
            Começa com 30 segundos. Cresce se você quiser.
          </h2>
          <p className="sheet-lead">Escolha pelo tempo que você tem agora.</p>
          <ul className="rows">
            {ROWS.map((r, i) => {
              const p = getPractice(r.slug);
              if (!p) return null;
              return (
                <li key={r.slug}>
                  <Link href={`/pausar-agora/${p.slug}`} className="row">
                    <span className="row-n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="row-main">
                      <span className="row-k">{p.durationLabel}</span>
                      <span className="row-t">{p.title}</span>
                    </span>
                    <TileWide kind={r.art} />
                    <span className="row-d">{p.shortDescription}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link href="/pausar-agora" className="pill-navy">
            Ver todas as práticas
          </Link>
        </div>
      </section>

      {/* CAPÍTULO 04 */}
      <section id="salas" className="g-c4" aria-labelledby="h-c4">
        <Corners left="Território e espaço" n="04" />
        <h2 id="h-c4" className="g-h2 g-h2-88 g-navy">
          Um lugar para pausar. Perto de você.
        </h2>
        <div className="c4-grid">
          <div className="c4-map">
            <svg aria-hidden="true" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid slice" focusable="false">
              <path d="M-20 320 C 120 280, 200 380, 340 330 S 540 240, 640 280" fill="none" stroke="#2D7A72" strokeWidth="30" strokeLinecap="round" opacity=".35" />
              <path d="M0 130 L600 180M150 0 L200 420M430 0 L480 420" stroke="#FCFAF5" strokeWidth="3" fill="none" />
              <circle cx="130" cy="210" r="12" fill="#315A45" stroke="#FCFAF5" strokeWidth="3" />
              <circle cx="270" cy="110" r="12" fill="#315A45" stroke="#FCFAF5" strokeWidth="3" />
              <circle cx="390" cy="300" r="16" fill="#D8A742" stroke="#09263F" strokeWidth="3" />
              <circle cx="520" cy="130" r="12" fill="#315A45" stroke="#FCFAF5" strokeWidth="3" />
            </svg>
            <div className="c4-map-card">
              <p className="k-green">Mapa Desacelera(AÇÃO)</p>
              <p className="c4-map-t">Tempo, natureza, cultura e respiro</p>
              <p className="c4-map-s">Manaus, Boa Vista e interior do Amazonas. {places.length} lugares.</p>
              <Link href="/mapa" className="pill-navy pill-sm">
                Abrir o mapa
              </Link>
            </div>
            <p className="c4-note">Dados das planilhas do projeto, com a fonte em cada lugar. Confirme horário, acesso e condições antes da visita.</p>
          </div>
          <div className="c4-room">
            <p className="k-navy">Sala de Bem-Estar</p>
            <h3 className="c4-room-t">Reserve um tempo e um espaço para você.</h3>
            <RoomSlots />
            <p className="c4-room-s">Horários simulados. A Sala não substitui atendimento médico, psicológico ou de emergência.</p>
            <Link href="/sala-de-bem-estar/agendar" className="pill-navy pill-sm c4-room-btn">
              Agendar sala
            </Link>
          </div>
        </div>
      </section>

      {/* CAPÍTULO 05 */}
      <section className="g-c5" aria-labelledby="h-c5">
        <Corners left="Conteúdos" n="05" />
        <div className="c5-tiles" aria-hidden="true" data-spread>
          <Tile kind="agua" className="ct ct-1 float1" />
          <Tile kind="aneis" className="ct ct-2 float2" />
          <Tile kind="pedras" className="ct ct-3 float3" />
          <Tile kind="pontos" className="ct ct-4 float1" />
          <Tile kind="horizonte" className="ct ct-5 float2" />
        </div>
        <div className="c5-copy">
          <p className="c5-k">Cinco editorias. Escolha por onde começar.</p>
          <h2 id="h-c5" className="g-h2 g-h2-96 g-navy">
            Respirar.
            <br />
            Organizar. Retomar.
          </h2>
          <p className="chips">
            {EDITORIAS_HOME.map((e) => (
              <Link key={e} href={`/conteudos?editoria=${encodeURIComponent(e)}`} className="chip-pill">
                {e}
              </Link>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
