import Link from 'next/link';

const CHOICES = [
  { label: 'sem tempo', hint: 'uma prática de 1 minuto', href: '/pausar-agora/pausa-visual' },
  { label: 'ansioso(a)', hint: 'grounding 5-4-3-2-1, 3 min', href: '/pausar-agora/grounding-5-4-3-2-1' },
  { label: 'sobrecarregado(a)', hint: 'descarregar a mente', href: '/descarregar-a-mente' },
  { label: 'me cuidar', hint: 'todas as práticas', href: '/pausar-agora' },
];

/**
 * A escolha da necessidade como frase, e não como blocos:
 * "Hoje estou sem tempo, ansioso(a) ou sobrecarregado(a). Ou só quero me cuidar."
 */
export function Sentence() {
  const [a, b, c, d] = CHOICES;
  const word = (x: (typeof CHOICES)[number]) => (
    <Link href={x.href} className="sw-link">
      <span className="sw-word">{x.label}</span>
      <span className="sw-hint">{x.hint}</span>
    </Link>
  );
  return (
    <p className="sentence">
      Hoje estou {word(a)}, {word(b)} ou {word(c)}. Ou só quero {word(d)}.
    </p>
  );
}
