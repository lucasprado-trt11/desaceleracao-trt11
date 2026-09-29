'use client';

import { useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/components/ui/primitives';
import type { BrainDumpCategory } from '@/data/types';

export type SortItem = { id: string; text: string; category?: BrainDumpCategory };
export type SortColumn = { id: BrainDumpCategory; title: string; hint?: string; icon: string; short?: string };

export const DEFAULT_COLS: SortColumn[] = [
  { id: 'now', title: 'Fazer agora', hint: 'Uma ação pequena e possível', icon: 'check', short: 'Agora' },
  { id: 'plan', title: 'Planejar', hint: 'Precisa de data ou bloco de tempo', icon: 'calendar-days', short: 'Planejar' },
  { id: 'delegate', title: 'Delegar ou consultar', hint: 'Depende de outra pessoa', icon: 'user', short: 'Delegar' },
  { id: 'release', title: 'Deixar ir', hint: 'Não precisa ser resolvido agora', icon: 'cloud', short: 'Deixar ir' },
];

type Props = {
  items: SortItem[];
  onChange: (items: SortItem[]) => void;
  columns?: SortColumn[];
  className?: string;
};

/**
 * Organizador em quatro colunas. Funciona por arrastar e soltar, por botões "Mover"
 * e pelo teclado (foque um cartão e pressione 1–4, ou 0 para devolver).
 */
export function SortBoard({ items, onChange, columns = DEFAULT_COLS, className }: Props) {
  const [msg, setMsg] = useState('');
  const [drag, setDrag] = useState<string | null>(null);

  const move = (id: string, cat: BrainDumpCategory) => {
    const col = columns.find((c) => c.id === cat);
    const item = items.find((i) => i.id === id);
    onChange(items.map((it) => (it.id === id ? { ...it, category: cat } : it)));
    setMsg(col ? `“${item?.text}” movido para ${col.title}.` : 'Cartão devolvido para organizar.');
  };

  const onKey = (e: KeyboardEvent, id: string) => {
    const n = Number(e.key);
    if (Number.isInteger(n) && n >= 0 && n <= columns.length && e.target === e.currentTarget) {
      e.preventDefault();
      move(id, n === 0 ? 'unclassified' : columns[n - 1].id);
    }
  };

  const card = (it: SortItem) => (
    <li key={it.id} className="dz-sort-card" draggable tabIndex={0} aria-label={`${it.text}. Pressione 1 a ${columns.length} para mover.`} onKeyDown={(e) => onKey(e, it.id)} onDragStart={(e) => { setDrag(it.id); try { e.dataTransfer.setData('text/plain', it.id); } catch { /* ignore */ } }}>
      <p className="dz-sort-text">{it.text}</p>
      <div className="dz-sort-moves" role="group" aria-label={`Mover “${it.text}” para`}>
        {columns
          .filter((c) => c.id !== it.category)
          .map((c) => (
            <button key={c.id} type="button" className="dz-move" title={`Mover para ${c.title}`} aria-label={`Mover para ${c.title}`} onClick={() => move(it.id, c.id)}>
              <Icon name={c.icon} size={15} />
              <span>{c.short ?? c.title}</span>
            </button>
          ))}
        {it.category && it.category !== 'unclassified' ? (
          <button type="button" className="dz-move" aria-label="Devolver para organizar" title="Devolver para organizar" onClick={() => move(it.id, 'unclassified')}>
            <Icon name="rotate-ccw" size={15} />
            <span>Devolver</span>
          </button>
        ) : null}
      </div>
    </li>
  );

  const loose = items.filter((i) => !i.category || i.category === 'unclassified');
  return (
    <div className={cx('dz-sort', className)}>
      {loose.length ? (
        <section className="dz-sort-loose" aria-labelledby="col-loose">
          <h3 id="col-loose" className="dz-sort-title">
            Para organizar<span className="dz-sort-n"> {loose.length}</span>
          </h3>
          <ul className="dz-sort-list dz-sort-list-row">{loose.map(card)}</ul>
        </section>
      ) : null}
      <div className="dz-sort-grid">
        {columns.map((c, idx) => {
          const list = items.filter((i) => i.category === c.id);
          return (
            <section key={c.id} className={cx('dz-sort-col', `dz-sort-${c.id}`)} aria-labelledby={`col-${c.id}`} onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); if (drag) move(drag, c.id); setDrag(null); }}>
              <header className="dz-sort-head">
                <Icon name={c.icon} size={20} />
                <div>
                  <h3 id={`col-${c.id}`} className="dz-sort-title">
                    {c.title}
                    <span className="dz-sort-n"> {list.length}</span>
                  </h3>
                  <p className="dz-caption dz-muted">
                    {c.hint} · tecla {idx + 1}
                  </p>
                </div>
              </header>
              {list.length ? <ul className="dz-sort-list">{list.map(card)}</ul> : <p className="dz-sort-empty">Arraste ou use os botões “Mover”.</p>}
            </section>
          );
        })}
      </div>
      <p className="dz-sr" aria-live="polite">
        {msg}
      </p>
    </div>
  );
}
