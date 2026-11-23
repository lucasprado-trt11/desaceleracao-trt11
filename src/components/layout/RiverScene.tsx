/**
 * Cena de abertura em largura total: o sol nasce atrás da água, com anéis de respiração.
 * Ilustração própria, só com tokens de cor. O sol sobe suavemente com a rolagem (quando o navegador permite
 * e a pessoa não pediu menos movimento) e a água ondula devagar.
 */
export function RiverScene() {
  return (
    <div className="scene" aria-hidden="true">
      <div className="scene-sun">
        <svg viewBox="0 0 600 600" focusable="false">
          <defs>
            <radialGradient id="rs-sun" cx="0.5" cy="0.45" r="0.55">
              <stop offset="0" style={{ stopColor: 'var(--gold)' }} />
              <stop offset="0.7" style={{ stopColor: 'var(--gold)' }} />
              <stop offset="1" style={{ stopColor: 'var(--terra)' }} />
            </radialGradient>
          </defs>
          <circle cx="300" cy="300" r="250" className="rs-ring rs-ring-3" />
          <circle cx="300" cy="300" r="205" className="rs-ring rs-ring-2" />
          <circle cx="300" cy="300" r="160" className="rs-ring rs-ring-1" />
          <circle cx="300" cy="300" r="118" fill="url(#rs-sun)" />
        </svg>
      </div>
      <svg className="scene-water" viewBox="0 0 1440 360" preserveAspectRatio="none" focusable="false">
        <path className="sw-1" d="M0 70 C 180 40, 360 100, 560 70 S 960 30, 1160 66 S 1360 90, 1440 64 L1440 360 L0 360 Z" />
        <path className="sw-2" d="M0 130 C 200 104, 380 160, 600 132 S 980 100, 1180 130 S 1380 150, 1440 126 L1440 360 L0 360 Z" />
        <path className="sw-3" d="M0 200 C 220 176, 420 226, 640 200 S 1000 172, 1200 198 S 1390 214, 1440 194 L1440 360 L0 360 Z" />
        <path className="sw-4" d="M0 268 C 240 248, 440 290, 680 268 S 1020 244, 1220 266 S 1400 280, 1440 262 L1440 360 L0 360 Z" />
      </svg>
    </div>
  );
}
