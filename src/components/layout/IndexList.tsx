import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

export type IndexItem = { title: string; sub?: string; meta?: string; href: string; aside?: string };

/** Índice editorial genérico (jogos, conteúdos...): numeral, título grande, linha fina, seta. */
export function IndexList({ items, label }: { items: IndexItem[]; label: string }) {
  return (
    <ol className="index-list" aria-label={label}>
      {items.map((it, i) => (
        <li key={it.href}>
          <Link href={it.href} className="index-row">
            <span className="index-n">{String(i + 1).padStart(2, '0')}</span>
            <span className="index-main">
              <span className="index-title">{it.title}</span>
              {it.sub ? <span className="index-sub">{it.sub}</span> : null}
              {it.meta ? <span className="index-meta">{it.meta}</span> : null}
            </span>
            {it.aside ? <span className="index-time">{it.aside}</span> : <span />}
            <span className="index-go" aria-hidden="true">
              <Icon name="arrow-right" size={24} />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
