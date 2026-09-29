'use client';

import { useId } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cx } from '@/components/ui/primitives';

export type PrivacyMode = 'none' | 'device' | 'account';

export function PrivacyChoice({ value, onChange, authenticated = false }: { value: PrivacyMode; onChange: (v: PrivacyMode) => void; authenticated?: boolean }) {
  const name = useId();
  const opts: { v: PrivacyMode; t: string; d: string; disabled?: boolean }[] = [
    { v: 'none', t: 'Não salvar', d: 'O texto é apagado ao sair desta página. Padrão.' },
    { v: 'device', t: 'Salvar neste dispositivo', d: 'Fica só neste navegador. Qualquer pessoa com acesso a ele poderá ver.' },
    { v: 'account', t: 'Salvar na minha área', d: authenticated ? 'Guardado na sua conta, só com o seu consentimento.' : 'Disponível após entrar com login institucional (ainda não integrado).', disabled: !authenticated },
  ];
  return (
    <fieldset className="dz-privacy">
      <legend className="dz-label">
        <Icon name="lock" size={18} /> Onde guardar o que você escreveu?
      </legend>
      {opts.map((o) => (
        <label key={o.v} className={cx('dz-radio', value === o.v && 'dz-radio-on', o.disabled && 'dz-radio-off')}>
          <input type="radio" name={name} value={o.v} checked={value === o.v} disabled={o.disabled} onChange={() => onChange(o.v)} />
          <span>
            <span className="dz-radio-title">{o.t}</span>
            <span className="dz-radio-desc">{o.d}</span>
          </span>
        </label>
      ))}
      <p className="dz-hint">Nada do que você escreve é enviado a serviços externos, analisado ou usado para avaliação.</p>
    </fieldset>
  );
}
