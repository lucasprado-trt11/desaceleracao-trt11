'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** "Pausar agora" fixo em todos os capítulos. Some nas telas de prática (a pausa já está em curso) e no modo app (a aba cumpre o papel). */
export function FloatingCta() {
  const path = usePathname() ?? '/';
  if (path.startsWith('/pausar-agora') || path.startsWith('/jogar-e-focar')) return null;
  return (
    <Link href="/pausar-agora" className="float-cta">
      Pausar agora
    </Link>
  );
}
