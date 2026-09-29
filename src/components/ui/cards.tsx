'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useFavorites, type FavoriteKind } from '@/lib/favorites';
import { Icon } from './Icon';
import { Button, DemoBadge, Tag, WaveArt, cx } from './primitives';

type Tone = 'river' | 'forest' | 'primary' | 'terra';

/* ---------- Botão Salvar (favoritos locais) ---------- */
export function SaveButton({ kind, id, label }: { kind: FavoriteKind; id: string; label?: string }) {
  const { isSaved, toggle } = useFavorites();
  const saved = isSaved(kind, id);
  return (
    <button type="button" className="dz-btn dz-btn-quiet dz-btn-sm" aria-pressed={saved} onClick={() => toggle(kind, id)} aria-label={`${saved ? 'Remover dos salvos' : 'Salvar'}${label ? `: ${label}` : ''}`}>
      <Icon name="bookmark" size={18} className={saved ? 'dz-filled' : ''} />
      <span>{saved ? 'Salvo' : 'Salvar'}</span>
    </button>
  );
}

/* ---------- PracticeCard ---------- */
export function PracticeCard({ id, title, duration, category, goal, contexts, icon = 'wind', tone = 'river', href, level = 3 }: {
  id: string; title: string; duration: string; category?: string; goal?: string; contexts?: string[]; icon?: string; tone?: Tone; href: string; level?: 2 | 3 | 4;
}) {
  const H = `h${level}` as 'h3';
  return (
    <article className="dz-card dz-practice">
      <div className="dz-practice-top">
        <span className={`dz-practice-icon dz-tone-${tone}`}>
          <Icon name={icon} size={26} />
        </span>
        <span className="dz-duration">
          <Icon name="clock" size={16} />
          {duration}
        </span>
      </div>
      {category ? <p className="dz-overline dz-muted">{category}</p> : null}
      <H className="dz-card-title">{title}</H>
      {goal ? <p className="dz-card-text">{goal}</p> : null}
      {contexts?.length ? (
        <ul className="dz-tags" aria-label="Contexto">
          {contexts.map((c) => (
            <li key={c}>
              <Tag>{c}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="dz-card-actions">
        <Button variant="primary" size="sm" icon="play" href={href} aria-label={`Começar: ${title}`}>
          Começar
        </Button>
        <SaveButton kind="practice" id={id} label={title} />
      </div>
    </article>
  );
}

/* ---------- ContentCard ---------- */
const TYPE_ICON: Record<string, string> = { Artigo: 'book-open', Áudio: 'headphones', Vídeo: 'play', Checklist: 'list-checks', Card: 'sparkle', Quiz: 'circle-help' };

export function ContentCard({ type, editoria, title, excerpt, duration, tone = 'river', sun, href }: {
  type: string; editoria?: string; title: string; excerpt?: string; duration?: string; tone?: Tone; sun?: number; href: string;
}) {
  return (
    <article className="dz-card dz-content">
      <div className="dz-content-cover">
        <WaveArt tone={tone} sun={sun} />
      </div>
      <div className="dz-content-body">
        <p className="dz-content-meta">
          <Tag tone="plain" icon={TYPE_ICON[type] ?? 'book-open'}>
            {type}
          </Tag>
          <span className="dz-muted">{editoria}</span>
        </p>
        <h3 className="dz-card-title dz-serif">
          <Link href={href} className="dz-stretch">
            {title}
          </Link>
        </h3>
        {excerpt ? <p className="dz-card-text">{excerpt}</p> : null}
        {duration ? <p className="dz-caption dz-muted">{duration}</p> : null}
      </div>
    </article>
  );
}

/* ---------- EventCard ---------- */
const FORMAT_ICON: Record<string, string> = { Presencial: 'map-pin', Online: 'eye', Híbrido: 'waves' };

export function EventCard({ day, month, weekday, time, kind, title, format, place, isDemo, href, action }: {
  day: string; month: string; weekday: string; time: string; kind?: string; title: string; format: string; place?: string; isDemo?: boolean; href: string; action?: ReactNode;
}) {
  return (
    <article className="dz-card dz-event">
      <div className="dz-event-date" aria-hidden="true">
        <span className="dz-event-day">{day}</span>
        <span className="dz-event-month">{month}</span>
      </div>
      <div className="dz-event-body">
        <p className="dz-caption dz-terra">{kind}</p>
        <h3 className="dz-card-title">
          <Link href={href} className="dz-stretch">
            {title}
          </Link>
        </h3>
        <p className="dz-caption dz-muted">
          <span className="dz-sr">{`${day} de ${month}, `}</span>
          {`${weekday} · ${time}`}
        </p>
        <div className="dz-tags-row">
          <Tag icon={FORMAT_ICON[format] ?? 'calendar-days'}>{format}</Tag>
          {place ? <Tag>{place}</Tag> : null}
          {isDemo ? <DemoBadge /> : null}
        </div>
      </div>
      {action}
    </article>
  );
}

/* ---------- MapPointCard ---------- */
export function MapPointCard({ name, city, duration, why, tags, accessible, icon = 'map-pin', tone = 'forest', isDemo, href, className }: {
  name: string; city: string; duration?: string; why?: string; tags?: string[]; accessible?: boolean; icon?: string; tone?: Tone; isDemo?: boolean; href?: string; className?: string;
}) {
  return (
    <article className={cx('dz-card', 'dz-point', className)}>
      <div className="dz-point-head">
        <span className={`dz-point-pin dz-tone-${tone}`}>
          <Icon name={icon} size={22} />
        </span>
        <div>
          <h3 className="dz-card-title">
            {href ? (
              <Link href={href} className="dz-stretch">
                {name}
              </Link>
            ) : (
              name
            )}
          </h3>
          <p className="dz-caption dz-muted">{city + (duration ? ` · ${duration}` : '')}</p>
        </div>
      </div>
      {why ? <p className="dz-card-text">{why}</p> : null}
      <div className="dz-tags-row">
        {(tags ?? []).map((t) => (
          <Tag key={t} tone="forest">
            {t}
          </Tag>
        ))}
        {accessible ? (
          <Tag tone="forest" icon="accessibility">
            Acessível
          </Tag>
        ) : null}
        {isDemo ? <DemoBadge /> : null}
      </div>
    </article>
  );
}
