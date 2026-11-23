import type { ReactNode } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';

/** Cabeçalho padrão de páginas internas: sobretítulo, H1 e texto de apoio. */
export function PageHead({ over, overColor, title, lead, children }: { over?: string; overColor?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="pg-pagehead">
      {over ? (
        <p className="pg-over" style={overColor ? { color: overColor } : undefined}>
          {over}
        </p>
      ) : null}
      <h1 className="pg-h1 pg-h1-inner">{title}</h1>
      {lead ? <p className="pg-lead">{lead}</p> : null}
      {children}
    </div>
  );
}

/** Cabeçalho de seção. Com `n`, vira um capítulo numerado ("01 — Pausar agora"). */
export function SectionHead({ over, title, sub, link, href, id, overColor, n }: { over: string; title: string; sub?: string; link?: string; href?: string; id?: string; overColor?: string; n?: string }) {
  return (
    <div className="pg-head">
      <div>
        <p className="pg-over" style={overColor ? { color: overColor } : undefined}>
          {n ? <span className="pg-idx">{n}</span> : null}
          {over}
        </p>
        <h2 id={id} className="pg-h2">
          {title}
        </h2>
        {sub ? <p className="pg-sub">{sub}</p> : null}
      </div>
      {link && href ? (
        <Link className="pg-link" href={href}>
          {link}
          <Icon name="arrow-right" size={18} />
        </Link>
      ) : null}
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="pr-crumb" aria-label="Trilha">
      {items.map((it, i) => (
        <span key={it.label} className="pr-crumb-item">
          {it.href ? <Link href={it.href}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          {i < items.length - 1 ? <Icon name="chevron-right" size={16} /> : null}
        </span>
      ))}
    </nav>
  );
}
