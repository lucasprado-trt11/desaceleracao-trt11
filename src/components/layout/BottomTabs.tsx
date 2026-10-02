'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/Icon';
import { APP_TABS, tabFor } from '@/lib/appTabs';

/** Barra de abas do modo app. Só aparece em telas estreitas ou com o app instalado (ver pages.css). */
export function BottomTabs() {
  const path = usePathname() ?? '/';
  const current = tabFor(path);
  return (
    <nav className="app-tabs" aria-label="Navegação do app">
      <ul>
        {APP_TABS.map((t) => {
          const on = t.id === current;
          return (
            <li key={t.id}>
              <Link href={t.href} className="app-tab" aria-current={on ? 'page' : undefined}>
                <span className="app-tab-pill">
                  <Icon name={t.icon} size={22} strokeWidth={on ? 2.1 : 1.75} />
                </span>
                <span className="app-tab-label">{t.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
