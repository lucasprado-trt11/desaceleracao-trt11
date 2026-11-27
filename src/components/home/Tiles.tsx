import type { CSSProperties } from 'react';

/**
 * Peças ilustradas do sistema visual (canvas "Direção Grail"): água, anéis, pedras, pontos e horizonte.
 * Uma peça por editoria, em vez de brasões. Cores fixas de ilustração (não mudam com o tema).
 */
export type TileKind = 'agua' | 'aneis' | 'pedras' | 'pontos' | 'horizonte';

function Art({ kind }: { kind: TileKind }) {
  switch (kind) {
    case 'agua':
      return (
        <>
          <rect width="100" height="100" fill="#2D7A72" />
          <path d="M-10 32 q15-14 30 0 t30 0 t30 0 t30 0M-10 52 q15-14 30 0 t30 0 t30 0 t30 0M-10 72 q15-14 30 0 t30 0 t30 0 t30 0" fill="none" stroke="#F7F2E8" strokeWidth="5" strokeLinecap="round" />
        </>
      );
    case 'aneis':
      return (
        <>
          <rect width="100" height="100" fill="#0F3557" />
          <g fill="none" stroke="#D8A742" strokeWidth="4">
            <circle cx="50" cy="62" r="13" />
            <circle cx="50" cy="62" r="26" />
            <circle cx="50" cy="62" r="39" />
          </g>
        </>
      );
    case 'pedras':
      return (
        <>
          <rect width="100" height="100" fill="#F4E1D9" />
          <ellipse cx="34" cy="62" rx="24" ry="17" fill="#B9654D" />
          <ellipse cx="66" cy="42" rx="19" ry="14" fill="#9A4E38" />
          <ellipse cx="64" cy="76" rx="15" ry="11" fill="#D8A742" />
        </>
      );
    case 'pontos':
      return (
        <>
          <rect width="100" height="100" fill="#DCE9D8" />
          <g fill="#315A45">
            {[20, 43, 66, 89].flatMap((y) => [20, 43, 66, 89].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6" />))}
          </g>
        </>
      );
    default:
      return (
        <>
          <rect width="100" height="100" fill="#DCEAF5" />
          <circle cx="50" cy="58" r="22" fill="#D8A742" />
          <rect y="58" width="100" height="42" fill="#0F3557" />
          <path d="M0 70h100M0 82h100" stroke="#DCEAF5" strokeWidth="3" />
        </>
      );
  }
}

/** Peça quadrada decorativa. A posição e a rotação vêm de classes e variáveis CSS. */
export function Tile({ kind, className, style }: { kind: TileKind; className?: string; style?: CSSProperties }) {
  return (
    <div className={['tile', className].filter(Boolean).join(' ')} style={style}>
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
        <Art kind={kind} />
      </svg>
    </div>
  );
}

/** Faixa larga (linhas do índice de pausas): a mesma peça esticada. */
export function TileWide({ kind }: { kind: TileKind }) {
  return (
    <div className="tile tile-wide" aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false" preserveAspectRatio="xMidYMid slice">
        <Art kind={kind} />
      </svg>
    </div>
  );
}
