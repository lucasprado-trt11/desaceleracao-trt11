/**
 * Ilustração própria do portal: um horizonte de rio ao amanhecer, com anéis de respiração ao redor do sol
 * e a luz refletida na água. Só usa tokens de cor (funciona nos três temas) e fica parada com "reduzir movimento".
 */
export function HeroArt({ className }: { className?: string }) {
  const reflections = [
    { y: 392, w: 150, o: 0.9 },
    { y: 408, w: 112, o: 0.7 },
    { y: 424, w: 84, o: 0.55 },
    { y: 440, w: 58, o: 0.4 },
    { y: 456, w: 36, o: 0.28 },
  ];
  return (
    <svg className={['hero-art', className].filter(Boolean).join(' ')} viewBox="0 0 520 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ha-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--primary-light)' }} />
          <stop offset="0.62" style={{ stopColor: 'var(--cream)' }} />
          <stop offset="1" style={{ stopColor: 'var(--terra-soft)' }} />
        </linearGradient>
        <radialGradient id="ha-sun" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" style={{ stopColor: 'var(--gold)' }} />
          <stop offset="0.72" style={{ stopColor: 'var(--gold)' }} />
          <stop offset="1" style={{ stopColor: 'var(--terra)' }} />
        </radialGradient>
      </defs>
      <rect width="520" height="640" fill="url(#ha-sky)" />

      <g className="ha-rings" fill="none" strokeWidth="1.5">
        <circle cx="300" cy="300" r="118" className="ha-ring ha-ring-1" />
        <circle cx="300" cy="300" r="164" className="ha-ring ha-ring-2" />
        <circle cx="300" cy="300" r="212" className="ha-ring ha-ring-3" />
      </g>
      <circle cx="300" cy="300" r="88" fill="url(#ha-sun)" className="ha-sun" />

      <path d="M0 372 C 90 356, 170 388, 260 372 S 440 352, 520 370 L520 640 L0 640 Z" className="ha-water ha-water-1" />
      {reflections.map((r) => (
        <rect key={r.y} x={300 - r.w / 2} y={r.y} width={r.w} height="3" rx="1.5" className="ha-glint" style={{ opacity: r.o }} />
      ))}
      <path d="M0 440 C 80 424, 180 458, 280 440 S 450 424, 520 438 L520 640 L0 640 Z" className="ha-water ha-water-2" />
      <path d="M0 512 C 100 494, 190 530, 290 512 S 440 496, 520 508 L520 640 L0 640 Z" className="ha-water ha-water-3" />
      <path d="M0 580 C 110 566, 200 596, 300 580 S 450 568, 520 578 L520 640 L0 640 Z" className="ha-water ha-water-4" />
    </svg>
  );
}
