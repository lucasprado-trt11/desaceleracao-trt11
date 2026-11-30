import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Icon } from './Icon';
import { Trt11Logo } from './Trt11Logo';

export const cx = (...a: (string | false | null | undefined)[]) => a.filter(Boolean).join(' ');

/* ---------- Wordmark ---------- */
export function Wordmark({ size, showOrg, className }: { size?: 'sm' | 'md' | 'lg'; showOrg?: boolean; className?: string }) {
  return (
    <span className={cx('dz-wordmark', size === 'lg' && 'dz-wordmark-lg', size === 'sm' && 'dz-wordmark-sm', className)}>
      <span className="dz-sr">Desacelera(AÇÃO)</span>
      <span aria-hidden="true" className="dz-wm">
        <span className="dz-wm-a">Desacelera</span>
        <span className="dz-wm-b">
          <span className="dz-wm-p">(</span>AÇÃO<span className="dz-wm-p">)</span>
        </span>
      </span>
      {showOrg ? (
        <span className="dz-wm-org">
          <Trt11Logo variant="horizontal-escuro" height={32} decorative />
        </span>
      ) : null}
    </span>
  );
}

/* ---------- Button ---------- */
type BtnProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: 'primary' | 'secondary' | 'river' | 'quiet';
  size?: 'sm' | 'md' | 'lg';
  icon?: string;
  iconEnd?: string;
  href?: string;
  full?: boolean;
  external?: boolean;
  children?: ReactNode;
};

export function Button({ variant = 'secondary', size = 'md', icon, iconEnd, href, full, external, className, children, ...rest }: BtnProps) {
  const cls = cx('dz-btn', `dz-btn-${variant}`, `dz-btn-${size}`, full && 'dz-btn-full', className);
  const kids = (
    <>
      {icon ? <Icon name={icon} size={size === 'lg' ? 22 : 18} /> : null}
      {children != null ? <span>{children}</span> : null}
      {iconEnd ? <Icon name={iconEnd} size={18} /> : null}
    </>
  );
  if (href) {
    const aria = (rest as { 'aria-label'?: string })['aria-label'];
    return external ? (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" aria-label={aria}>
        {kids}
      </a>
    ) : (
      <Link className={cls} href={href} aria-label={aria}>
        {kids}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} {...rest}>
      {kids}
    </button>
  );
}

/* ---------- Tag ---------- */
export function Tag({ tone = 'neutral', icon, children, className }: { tone?: 'neutral' | 'river' | 'forest' | 'terra' | 'primary' | 'gold' | 'plain'; icon?: string; children?: ReactNode; className?: string }) {
  return (
    <span className={cx('dz-tag', `dz-tag-${tone}`, className)}>
      {icon ? <Icon name={icon} size={15} /> : null}
      {children}
    </span>
  );
}

/* ---------- Avisos ---------- */
export function DemoBadge() {
  return (
    <span className="dz-demo-badge">
      <Icon name="info" size={14} />
      Demonstrativo
    </span>
  );
}

export function DemoNotice({ compact, children, className }: { compact?: boolean; children?: ReactNode; className?: string }) {
  return (
    <div className={cx('dz-demo', compact && 'dz-demo-compact', className)} role="note">
      <Icon name="info" size={20} />
      <p>
        <strong>Dados demonstrativos. </strong>
        {children ?? 'Informações demonstrativas para prototipação. Confirme horário, acesso e condições antes da visita.'}
      </p>
    </div>
  );
}

const NOTICE_ICON = { info: 'info', health: 'heart', warning: 'triangle-alert', error: 'triangle-alert', success: 'check', privacy: 'lock' } as const;

export function Notice({ tone = 'info', title, children, className }: { tone?: keyof typeof NOTICE_ICON; title?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={cx('dz-notice', `dz-notice-${tone}`, className)} role={tone === 'error' ? 'alert' : 'note'}>
      <span className="dz-notice-icon">
        <Icon name={NOTICE_ICON[tone]} size={20} />
      </span>
      <div>
        {title ? <p className="dz-notice-title">{title}</p> : null}
        <div className="dz-notice-text">{children}</div>
      </div>
    </div>
  );
}

export function EmptyState({ icon = 'bookmark', title, children, action, className }: { icon?: string; title?: string; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('dz-empty', className)}>
      <span className="dz-empty-icon" aria-hidden="true">
        <Icon name={icon} size={28} />
      </span>
      {title ? <p className="dz-empty-title">{title}</p> : null}
      <p className="dz-empty-text">{children}</p>
      {action ?? null}
    </div>
  );
}

/* ---------- Cartão de necessidade (home) ---------- */
export function NeedChoice({ title, hint, icon = 'wind', tone = 'river', href }: { title: string; hint?: string; icon?: string; tone?: 'river' | 'forest' | 'primary' | 'terra'; href: string }) {
  return (
    <Link className={cx('dz-need', `dz-need-${tone}`)} href={href}>
      <span className="dz-need-icon">
        <Icon name={icon} size={24} />
      </span>
      <span className="dz-need-text">
        <span className="dz-need-title">{title}</span>
        {hint ? <span className="dz-need-hint">{hint}</span> : null}
      </span>
      <Icon name="arrow-right" size={20} className="dz-need-arrow" />
    </Link>
  );
}

/* ---------- Capa abstrata de água ---------- */
export function WaveArt({ tone = 'river', sun = 250 }: { tone?: 'river' | 'forest' | 'primary' | 'terra'; sun?: number }) {
  return (
    <svg className={`dz-waveart dz-waveart-${tone}`} viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true">
      <rect className="dz-wa-bg" x="0" y="0" width="320" height="140" />
      <path className="dz-wa-1" d="M0 88 C 60 64, 110 112, 170 88 S 270 64, 320 84 L320 140 L0 140 Z" />
      <path className="dz-wa-2" d="M0 108 C 70 90, 130 128, 200 106 S 290 92, 320 104 L320 140 L0 140 Z" />
      <circle className="dz-wa-sun" cx={sun} cy="44" r="16" />
    </svg>
  );
}
