'use client';

import { useMemo } from 'react';
import { ROOM_LOCATIONS, firstBookableDate, slotsFor } from '@/data/booking';

/** Três horários da Sala de Bem-Estar (simulação), como no painel do capítulo 04. */
export function RoomSlots() {
  const slots = useMemo(() => {
    const all = slotsFor(firstBookableDate(), ROOM_LOCATIONS[0].id);
    const pick = [...all.filter((s) => s.isAvailable).slice(0, 2), ...all.filter((s) => !s.isAvailable).slice(0, 1)];
    return pick.sort((a, b) => a.startTime.localeCompare(b.startTime));
  }, []);
  return (
    <ul className="room-slots" aria-label="Exemplo de horários (simulação)">
      {slots.map((s) => (
        <li key={s.startTime} className={s.isAvailable ? 'is-free' : 'is-busy'}>
          <span>{s.startTime}</span>
          <small>{s.isAvailable ? 'Livre' : 'Ocupado'}</small>
        </li>
      ))}
    </ul>
  );
}
