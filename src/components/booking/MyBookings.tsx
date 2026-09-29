'use client';

import { useState } from 'react';
import { longDate } from '@/data/booking';
import type { Booking } from '@/data/types';
import { bookingService } from '@/lib/adapters';
import { bookingToIcs, downloadFile } from '@/lib/ics';
import { KEYS, useStored } from '@/lib/storage';
import { Button, DemoNotice, EmptyState, Tag } from '@/components/ui/primitives';

const EMPTY: Booking[] = [];
const STATUS: Record<Booking['status'], { label: string; tone: 'river' | 'terra' | 'neutral'; icon: string }> = {
  confirmed: { label: 'Confirmada', tone: 'river', icon: 'check' },
  waitlist: { label: 'Lista de espera', tone: 'terra', icon: 'hourglass' },
  cancelled: { label: 'Cancelada', tone: 'neutral', icon: 'x' },
};

export function MyBookings() {
  const [list] = useStored<Booking[]>(KEYS.bookings, EMPTY);
  const [asking, setAsking] = useState<string | null>(null);
  const sorted = [...list].sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  const active = sorted.filter((b) => b.status !== 'cancelled');

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-6)' }}>
      <DemoNotice>As reservas abaixo são simuladas e ficam apenas neste navegador.</DemoNotice>
      {sorted.length === 0 ? (
        <EmptyState icon="calendar-days" action={<Button variant="primary" href="/sala-de-bem-estar/agendar">Escolher um horário</Button>}>
          Você não tem reservas futuras. Se quiser, escolha um horário para cuidar de você.
        </EmptyState>
      ) : (
        <ul className="bk-list" aria-label="Minhas reservas">
          {sorted.map((b) => {
            const s = STATUS[b.status];
            return (
              <li key={b.id} className="dz-card bk-item">
                <div>
                  <div className="dz-tags-row">
                    <Tag tone={s.tone} icon={s.icon}>{s.label}</Tag>
                    <Tag>{b.modality}</Tag>
                  </div>
                  <h2 className="dz-card-title" style={{ marginTop: 8 }}>{longDate(b.date)}, {b.startTime}–{b.endTime}</h2>
                  <p className="dz-caption dz-muted">{b.location}</p>
                </div>
                <div className="dz-controls">
                  {b.status === 'confirmed' ? (
                    <Button variant="quiet" size="sm" icon="calendar-plus" onClick={() => downloadFile('reserva-sala-de-bem-estar.ics', bookingToIcs(b), 'text/calendar')}>.ics</Button>
                  ) : null}
                  {b.status !== 'cancelled' ? (
                    asking === b.id ? (
                      <>
                        <Button variant="primary" size="sm" onClick={() => { bookingService.cancel(b.id); setAsking(null); }}>Confirmar cancelamento</Button>
                        <Button variant="quiet" size="sm" onClick={() => setAsking(null)}>Manter</Button>
                      </>
                    ) : (
                      <Button variant="secondary" size="sm" icon="x" onClick={() => setAsking(b.id)} aria-label={`Cancelar reserva de ${longDate(b.date)}, ${b.startTime}`}>Cancelar</Button>
                    )
                  ) : (
                    <Button variant="quiet" size="sm" icon="trash-2" onClick={() => bookingService.remove(b.id)}>Remover</Button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <p className="pg-count" role="status" aria-live="polite">{active.length ? `${active.length} reserva(s) ativa(s).` : ''}</p>
    </div>
  );
}
