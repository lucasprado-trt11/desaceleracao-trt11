'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const TABS: [string, string][] = [
  ['Visão geral', '/minha-area'],
  ['Favoritos', '/minha-area/favoritos'],
  ['Preferências', '/minha-area/preferencias'],
];

export function AccountNav() {
  const path = usePathname();
  return (
    <nav aria-label="Minha área" className="ma-nav">
      {TABS.map(([label, href]) => (
        <Link key={href} href={href} className="dz-chip" aria-current={path === href ? 'page' : undefined} style={path === href ? { background: 'var(--primary)', color: 'var(--on-primary)', borderColor: 'var(--primary)' } : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
