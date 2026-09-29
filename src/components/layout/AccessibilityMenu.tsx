'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import { usePreferences, type A11yPrefs } from '@/lib/preferences';

export function AccessibilityMenu({ onClose, className }: { onClose?: () => void; className?: string }) {
  const { prefs, update } = usePreferences();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.querySelector<HTMLElement>('button')?.focus();
  }, []);

  const row = (k: keyof Pick<A11yPrefs, 'contrast' | 'dark' | 'reduceMotion' | 'mute'>, label: string, icon: string) => (
    <li key={k}>
      <button type="button" role="switch" className="dz-a11y-row" aria-checked={prefs[k]} onClick={() => update({ [k]: !prefs[k] })}>
        <Icon name={icon} size={20} />
        <span className="dz-a11y-name">{label}</span>
        <span className="dz-switch-track" aria-hidden="true" />
      </button>
    </li>
  );

  return (
    <div ref={ref} className={['dz-a11y', className].filter(Boolean).join(' ')} role="dialog" aria-label="Preferências de acessibilidade">
      <div className="dz-a11y-head">
        <p className="dz-a11y-title">Acessibilidade</p>
        {onClose ? (
          <button type="button" className="dz-iconbtn" aria-label="Fechar" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        ) : null}
      </div>
      <div className="dz-a11y-font" role="group" aria-label="Tamanho do texto">
        <span className="dz-a11y-name">
          <Icon name="type" size={20} /> Tamanho do texto
        </span>
        <div className="dz-a11y-steps">
          <button type="button" className="dz-iconbtn" aria-label="Reduzir texto" disabled={prefs.fontStep <= -1} onClick={() => update({ fontStep: prefs.fontStep - 1 })}>
            A−
          </button>
          <span aria-live="polite" className="dz-a11y-pct">
            {100 + prefs.fontStep * 12.5}%
          </span>
          <button type="button" className="dz-iconbtn" aria-label="Aumentar texto" disabled={prefs.fontStep >= 4} onClick={() => update({ fontStep: prefs.fontStep + 1 })}>
            A+
          </button>
        </div>
      </div>
      <ul className="dz-a11y-list">
        {row('contrast', 'Alto contraste', 'contrast')}
        {row('dark', 'Modo escuro', 'moon')}
        {row('reduceMotion', 'Reduzir animações', 'pause')}
        {row('mute', 'Desligar sons', 'volume-x')}
      </ul>
      <div className="dz-a11y-links">
        <a href="#conteudo" className="dz-link" onClick={onClose}>
          Ir para o conteúdo principal
        </a>
        <Link href="/acessibilidade" className="dz-link">
          Página de acessibilidade
        </Link>
      </div>
    </div>
  );
}
