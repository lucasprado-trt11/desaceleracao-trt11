'use client';

import { useState } from 'react';

export type SlotOption = { time: string; available: boolean };

export function TimeSlotPicker({ slots, value, onChange, label = 'Horários disponíveis', className }: {
  slots: SlotOption[]; value?: string | null; onChange?: (time: string) => void; label?: string; className?: string;
}) {
  const [inner, setInner] = useState<string | null>(value ?? null);
  const val = value !== undefined ? value : inner;
  return (
    <fieldset className={['dz-slots', className].filter(Boolean).join(' ')}>
      <legend className="dz-label">{label}</legend>
      <div className="dz-slots-grid">
        {slots.map((s) => {
          const on = val === s.time;
          return (
            <button
              key={s.time}
              type="button"
              className="dz-slot"
              disabled={!s.available}
              aria-pressed={on}
              onClick={() => {
                setInner(s.time);
                onChange?.(s.time);
              }}
            >
              <span className="dz-slot-time">{s.time}</span>
              <span className="dz-slot-state">{!s.available ? 'Ocupado' : on ? 'Escolhido' : 'Livre'}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
