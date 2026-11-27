'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** "Pausar agora" fixo, centralizado no rodapé da tela, em todos os capítulos. Some onde a pausa já está em curso. */
export function FloatingCta() {
  const path = usePathname() ?? '/';
  if (path.startsWith('/pausar-agora') || path.startsWith('/jogar-e-focar')) return null;
  return (
    <Link href="/pausar-agora" className="float-cta">
      Pausar agora
    </Link>
  );
}
