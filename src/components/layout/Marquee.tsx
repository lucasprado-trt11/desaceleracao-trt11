/** Letreiro lento com as assinaturas do portal. Com "reduzir movimento", vira texto parado. Decorativo (aria-hidden). */
const PHRASES = ['Respire.', 'Reorganize.', 'Retome.', 'Seu tempo também importa.', 'Pausar também é seguir em frente.'];

export function Marquee() {
  const row = PHRASES.map((p) => (
    <span key={p} className="marquee-item">
      {p}
      <i aria-hidden="true" />
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <div className="marquee-row">{row}</div>
        <div className="marquee-row">{row}</div>
      </div>
    </div>
  );
}
