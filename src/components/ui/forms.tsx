'use client';

import { forwardRef, useId, useState, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Icon } from './Icon';
import { cx } from './primitives';

/* ---------- FilterChips (seleção única ou múltipla) ---------- */
type ChipsProps<T extends string> = {
  label: string;
  options: readonly T[] | readonly { value: T; label: string }[];
  multiple?: boolean;
  value?: T | T[] | null;
  onChange?: (v: T | T[] | null) => void;
  className?: string;
};

export function FilterChips<T extends string>({ label, options, multiple, value, onChange, className }: ChipsProps<T>) {
  const [inner, setInner] = useState<T | T[] | null>(value ?? (multiple ? [] : null));
  const val = value !== undefined ? value : inner;
  const opts = (options as readonly (T | { value: T; label: string })[]).map((o) => (typeof o === 'string' ? { value: o as T, label: o as string } : o));
  const isOn = (o: T) => (multiple ? ((val as T[] | null) ?? []).includes(o) : val === o);
  const toggle = (o: T) => {
    let next: T | T[] | null;
    if (multiple) {
      const cur = (val as T[] | null) ?? [];
      next = cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o];
    } else next = val === o ? null : o;
    setInner(next);
    onChange?.(next);
  };
  return (
    <fieldset className={cx('dz-chips', className)}>
      <legend className="dz-chips-legend">{label}</legend>
      <div className="dz-chips-row">
        {opts.map((o) => (
          <button key={o.value} type="button" className="dz-chip" aria-pressed={isOn(o.value)} onClick={() => toggle(o.value)}>
            {isOn(o.value) ? <Icon name="check" size={16} /> : null}
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/* ---------- Field ---------- */
type FieldBase = { label: string; hint?: string; error?: string; optional?: boolean; wrapperClassName?: string };
type InputFieldProps = FieldBase & InputHTMLAttributes<HTMLInputElement> & { multiline?: false };
type AreaFieldProps = FieldBase & TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true };

export const Field = forwardRef<HTMLInputElement | HTMLTextAreaElement, InputFieldProps | AreaFieldProps>(function Field(props, ref) {
  const { label, hint, error, optional, wrapperClassName, multiline, className, ...rest } = props;
  const id = useId();
  const desc = [hint ? `${id}-h` : null, error ? `${id}-e` : null].filter(Boolean).join(' ') || undefined;
  const common = { id, className: cx('dz-input', multiline && 'dz-textarea', className), 'aria-describedby': desc, 'aria-invalid': error ? true : undefined };
  return (
    <div className={cx('dz-field', error && 'dz-field-error', wrapperClassName)}>
      <label htmlFor={id} className="dz-label">
        {label}
        {optional ? <span className="dz-muted dz-optional"> (opcional)</span> : null}
      </label>
      {hint ? (
        <p id={`${id}-h`} className="dz-hint">
          {hint}
        </p>
      ) : null}
      {multiline ? (
        <textarea ref={ref as React.Ref<HTMLTextAreaElement>} {...common} {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)} />
      ) : (
        <input ref={ref as React.Ref<HTMLInputElement>} {...common} {...(rest as InputHTMLAttributes<HTMLInputElement>)} />
      )}
      {error ? (
        <p id={`${id}-e`} className="dz-error">
          <Icon name="triangle-alert" size={16} />
          {error}
        </p>
      ) : null}
    </div>
  );
});

/* ---------- Select ---------- */
export function SelectField({ label, value, onChange, options, hint }: { label: string; value: string; onChange: (v: string) => void; options: readonly string[]; hint?: string }) {
  const id = useId();
  return (
    <div className="dz-field">
      <label htmlFor={id} className="dz-label">
        {label}
      </label>
      {hint ? <p className="dz-hint">{hint}</p> : null}
      <select id={id} className="dz-input dz-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}

/* ---------- Switch ---------- */
export function Switch({ checked, onChange, children }: { checked: boolean; onChange: (v: boolean) => void; children: React.ReactNode }) {
  return (
    <button type="button" className="dz-switch" role="switch" aria-checked={checked} onClick={() => onChange(!checked)}>
      <span className="dz-switch-track" aria-hidden="true" />
      {children}
    </button>
  );
}

/* ---------- Consentimento (checkbox) ---------- */
export const CheckField = forwardRef<HTMLInputElement, { label: React.ReactNode; error?: string } & InputHTMLAttributes<HTMLInputElement>>(function CheckField({ label, error, ...rest }, ref) {
  const id = useId();
  return (
    <div className={cx('dz-field', error && 'dz-field-error')}>
      <label className="dz-check" htmlFor={id}>
        <input ref={ref} id={id} type="checkbox" aria-invalid={error ? true : undefined} aria-describedby={error ? `${id}-e` : undefined} {...rest} />
        <span>{label}</span>
      </label>
      {error ? (
        <p id={`${id}-e`} className="dz-error">
          <Icon name="triangle-alert" size={16} />
          {error}
        </p>
      ) : null}
    </div>
  );
});
