'use client';

import { useMemo } from 'react';
import { ROOM_LOCATIONS, firstBookableDate, longDate, slotsFor } from '@/data/booking';
import { DemoNotice } from '@/components/ui/primitives';
import { TimeSlotPicker } from './TimeSlotPicker';

/** Amostra de horários na home. Leva ao fluxo completo de agendamento. */
export function HomeSlots() {
  const date = useMemo(() => firstBookableDate(), []);
  const slots = slotsFor(date, ROOM_LOCATIONS[0].id).slice(0, 6).map((s) => ({ time: s.startTime, available: s.isAvailable }));
  return (
    <div className="hm-room-card">
      <TimeSlotPicker label={`Próximo dia útil: ${longDate(date)}`} slots={slots} />
      <DemoNotice compact>Horários simulados para prototipação.</DemoNotice>
    </div>
  );
}
