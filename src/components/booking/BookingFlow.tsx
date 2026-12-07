'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  DURATIONS, MODALITIES, MONTHS, ROOM_HEALTH_NOTICE, ROOM_LOCATIONS, ROOM_RULES, firstBookableDate, isWeekday, isoDate, longDate, parseIso, slotsFor,
} from '@/data/booking';
import type { Booking } from '@/data/types';
import { bookingService } from '@/lib/adapters';
import { bookingToIcs, downloadFile } from '@/lib/ics';
import { Icon } from '@/components/ui/Icon';
import { Button, DemoNotice, Notice } from '@/components/ui/primitives';
import { CheckField, FilterChips, SelectField } from '@/components/ui/forms';
import { TimeSlotPicker } from './TimeSlotPicker';

const STEPS = ['Local', 'Data e horário', 'Modalidade', 'Regras e confirmação'];
const WD = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const WD_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

function startOfWeek(d: Date) {
  const r = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const day = r.getDay();
  r.setDate(r.getDate() - (day === 0 ? 6 : day - 1));
  return r;
}

export function BookingFlow() {
  const today = useMemo(() => new Date(), []);
  const minDate = useMemo(() => firstBookableDate(today), [today]);
  const [step, setStep] = useState(0);
  const [location, setLocation] = useState(ROOM_LOCATIONS[0].id);
  const [date, setDate] = useState(minDate);
  const [view, setView] = useState<'Mensal' | 'Semanal'>('Mensal');
  const [month, setMonth] = useState(() => parseIso(minDate));
  const [week, setWeek] = useState(() => startOfWeek(parseIso(minDate)));
  const [duration, setDuration] = useState('15');
  const [time, setTime] = useState<string | null>(null);
  const [modality, setModality] = useState(MODALITIES[0]);
  const [accepted, setAccepted] = useState(false);
  const [waitTime, setWaitTime] = useState('');
  const [done, setDone] = useState<Booking | null>(null);
  const [msg, setMsg] = useState('');

  const locLabel = ROOM_LOCATIONS.find((l) => l.id === location)!.label;
  const slots = slotsFor(date, location, Number(duration));
  const chosen = slots.find((s) => s.startTime === time);
  const occupied = slots.filter((s) => !s.isAvailable);

  const pickDate = (iso: string) => { setDate(iso); setTime(null); setWaitTime(''); };
  const dayOk = (d: Date) => isoDate(d) >= minDate && isWeekday(d);
  const hasFree = (iso: string) => slotsFor(iso, location).some((s) => s.isAvailable);

  const create = (status: Booking['status']) => {
    const s = status === 'waitlist' ? occupied.find((o) => o.startTime === waitTime) : chosen;
    if (!s) return;
    const b = bookingService.create({ slotId: s.id, modality, location: locLabel, date, startTime: s.startTime, endTime: s.endTime, status });
    setDone(b);
  };

  /* ---------- Confirmação ---------- */
  if (done) {
    const wait = done.status === 'waitlist';
    return (
      <div className="bk-confirm" role="status">
        <span className="dz-done-mark" aria-hidden="true"><Icon name="check" size={28} /></span>
        <h2 className="pg-h2">{wait ? 'Você está na lista de espera.' : 'Reserva confirmada.'}</h2>
        <p className="pg-lead" style={{ color: 'var(--ink)' }}>
          {longDate(done.date)}, das {done.startTime} às {done.endTime}. {done.modality}.
        </p>
        <p className="dz-card-text">{done.location}</p>
        <DemoNotice>Esta reserva é simulada e fica só neste navegador. Nenhum e-mail foi enviado e nenhum sistema institucional foi acionado.</DemoNotice>
        <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
          <Button variant="primary" href="/sala-de-bem-estar/minhas-reservas" icon="list-checks">Ver minhas reservas</Button>
          {!wait ? (
            <Button variant="secondary" icon="calendar-plus" onClick={() => downloadFile('reserva-sala-de-bem-estar.ics', bookingToIcs(done), 'text/calendar')}>
              Adicionar ao calendário (.ics)
            </Button>
          ) : null}
          <Button variant="quiet" onClick={() => { setDone(null); setStep(0); setTime(null); setAccepted(false); }}>Fazer outra reserva</Button>
        </div>
      </div>
    );
  }

  /* ---------- Calendário mensal ---------- */
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const canPrevMonth = first > new Date(today.getFullYear(), today.getMonth(), 1);

  /* ---------- Calendário semanal ---------- */
  const weekDays = [0, 1, 2, 3, 4].map((i) => new Date(week.getFullYear(), week.getMonth(), week.getDate() + i));
  const canPrevWeek = isoDate(new Date(week.getFullYear(), week.getMonth(), week.getDate() - 1)) >= isoDate(startOfWeek(today));

  return (
    <div className="rm">
      <ol className="rm-steps" aria-label="Etapas da reserva">
        {STEPS.map((s, i) => (
          <li key={s} className={i < step ? 'done' : undefined} aria-current={i === step ? 'step' : undefined}>
            {i < step ? <Icon name="check" size={16} /> : null}
            {i < step ? s : `${i + 1} · ${s}`}
          </li>
        ))}
      </ol>
      <DemoNotice>Local, horários e regras desta reserva são simulados até a definição institucional da Sala de Bem-Estar. Em produção, será solicitado o login institucional.</DemoNotice>

      <div className="rm-main">
        <section className="rm-panel" aria-label={STEPS[step]}>
          {step === 0 && (
            <fieldset className="dz-privacy">
              <legend className="pg-h3" style={{ marginBottom: 'var(--space-3)' }}>{ROOM_LOCATIONS.length > 1 ? 'Escolha o local' : 'Local da Sala'}</legend>
              {ROOM_LOCATIONS.map((l) => (
                <label key={l.id} className={`dz-radio${location === l.id ? ' dz-radio-on' : ''}`}>
                  <input type="radio" name="local" checked={location === l.id} onChange={() => { setLocation(l.id); setTime(null); }} />
                  <span><span className="dz-radio-title">{l.label}</span></span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 1 && (
            <>
              <FilterChips label="Visualização" options={['Mensal', 'Semanal']} value={view} onChange={(v) => v && setView(v as 'Mensal' | 'Semanal')} />
              {view === 'Mensal' ? (
                <div>
                  <div className="cal-head">
                    <h2 className="pg-h3" aria-live="polite">{`${MONTHS[month.getMonth()]} de ${month.getFullYear()}`.replace(/^./, (c) => c.toUpperCase())}</h2>
                    <div>
                      <button type="button" className="dz-iconbtn" aria-label="Mês anterior" disabled={!canPrevMonth} onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><Icon name="chevron-left" /></button>
                      <button type="button" className="dz-iconbtn" aria-label="Próximo mês" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><Icon name="chevron-right" /></button>
                    </div>
                  </div>
                  <div className="cal" role="group" aria-label="Escolha a data">
                    {WD.map((d, i) => <span key={`w${i}`} className="wd" aria-hidden="true">{d}</span>)}
                    {Array.from({ length: first.getDay() }, (_, i) => <span key={`e${i}`} />)}
                    {Array.from({ length: daysInMonth }, (_, i) => {
                      const d = new Date(month.getFullYear(), month.getMonth(), i + 1);
                      const iso = isoDate(d);
                      const ok = dayOk(d);
                      return (
                        <button key={iso} type="button" disabled={!ok} className={ok ? 'av' : ''} aria-pressed={iso === date} aria-label={`${i + 1} de ${MONTHS[d.getMonth()]}${ok ? (hasFree(iso) ? '' : ', sem horários livres') : ', indisponível'}${iso === date ? ', escolhido' : ''}`} onClick={() => pickDate(iso)}>
                          {i + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="cal-head">
                    <h2 className="pg-h3">{`Semana de ${weekDays[0].getDate()} a ${weekDays[4].getDate()} de ${MONTHS[weekDays[4].getMonth()]}`}</h2>
                    <div>
                      <button type="button" className="dz-iconbtn" aria-label="Semana anterior" disabled={!canPrevWeek} onClick={() => setWeek(new Date(week.getFullYear(), week.getMonth(), week.getDate() - 7))}><Icon name="chevron-left" /></button>
                      <button type="button" className="dz-iconbtn" aria-label="Próxima semana" onClick={() => setWeek(new Date(week.getFullYear(), week.getMonth(), week.getDate() + 7))}><Icon name="chevron-right" /></button>
                    </div>
                  </div>
                  <div className="week">
                    {weekDays.map((d) => {
                      const iso = isoDate(d);
                      const ok = dayOk(d);
                      return (
                        <div key={iso} className="week-day">
                          <h3>{`${WD_NAMES[d.getDay()]}, ${d.getDate()}`}</h3>
                          {ok ? slotsFor(iso, location, Number(duration)).map((s) => (
                            <button key={s.id} type="button" disabled={!s.isAvailable} aria-pressed={iso === date && time === s.startTime} aria-label={`${longDate(iso)}, ${s.startTime}${s.isAvailable ? '' : ', ocupado'}`} onClick={() => { setDate(iso); setTime(s.startTime); }}>
                              {s.startTime}
                            </button>
                          )) : <span className="dz-caption dz-muted">Indisponível</span>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
              <FilterChips label="Duração" options={DURATIONS.map((d) => ({ value: String(d), label: `${d} min` }))} value={duration} onChange={(v) => { if (v) { setDuration(v as string); setTime(null); } }} />
              <TimeSlotPicker label={longDate(date).replace(/^./, (c) => c.toUpperCase())} value={time} onChange={setTime} slots={slots.map((s) => ({ time: s.startTime, available: s.isAvailable }))} />
              {occupied.length ? (
                <div className="pg-stack" style={{ gap: 'var(--space-3)' }}>
                  <h3 className="dz-label">Horário ocupado? Entre na lista de espera</h3>
                  <p className="dz-hint">Se a vaga for liberada, você será avisado(a). Nesta demonstração nenhum aviso é enviado.</p>
                  <SelectField label="Horário desejado" value={waitTime || 'Escolha um horário'} options={['Escolha um horário', ...occupied.map((o) => o.startTime)]} onChange={(v) => setWaitTime(v === 'Escolha um horário' ? '' : v)} />
                  <div><Button variant="secondary" size="sm" icon="hourglass" disabled={!waitTime} onClick={() => create('waitlist')}>Entrar na lista de espera</Button></div>
                </div>
              ) : null}
            </>
          )}

          {step === 2 && (
            <fieldset className="dz-privacy">
              <legend className="pg-h3" style={{ marginBottom: 'var(--space-3)' }}>Modalidade de uso</legend>
              {MODALITIES.map((m) => (
                <label key={m} className={`dz-radio${modality === m ? ' dz-radio-on' : ''}`}>
                  <input type="radio" name="modalidade" checked={modality === m} onChange={() => setModality(m)} />
                  <span><span className="dz-radio-title">{m}</span></span>
                </label>
              ))}
            </fieldset>
          )}

          {step === 3 && (
            <div className="pg-stack" style={{ gap: 'var(--space-5, 20px)' }}>
              <h2 className="pg-h3">Regras de uso</h2>
              <ul className="rm-rules">{ROOM_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
              <Notice tone="health">{ROOM_HEALTH_NOTICE}</Notice>
              <CheckField label="Li e concordo com as regras de uso." checked={accepted} onChange={(e) => setAccepted(e.target.checked)} />
            </div>
          )}

          <div className="dz-controls" style={{ justifyContent: 'space-between' }}>
            <Button variant="quiet" icon="arrow-left" disabled={step === 0} onClick={() => { setStep(step - 1); setMsg(''); }}>Voltar</Button>
            {step < 3 ? (
              <Button variant="primary" iconEnd="arrow-right" onClick={() => { if (step === 1 && !time) { setMsg('Escolha um horário livre para continuar.'); return; } setMsg(''); setStep(step + 1); }}>Continuar</Button>
            ) : (
              <Button variant="primary" size="lg" iconEnd="check" disabled={!accepted || !chosen} onClick={() => create('confirmed')}>Confirmar reserva</Button>
            )}
          </div>
          <p role="status" aria-live="polite" className="dz-error" style={{ display: msg ? 'flex' : 'none' }}>{msg}</p>
        </section>

        <aside className="rm-panel rm-sum" aria-label="Resumo da reserva">
          <h2 className="pg-h3">Sua reserva</h2>
          <dl>
            <dt>Local</dt><dd>{locLabel}</dd>
            <dt>Data</dt><dd>{longDate(date)}</dd>
            <dt>Horário</dt><dd>{chosen ? `${chosen.startTime} – ${chosen.endTime}` : 'Escolha na etapa 2'}</dd>
            <dt>Modalidade</dt><dd>{modality}</dd>
          </dl>
          <p className="dz-caption dz-muted">Precisa desistir depois? Em <Link href="/sala-de-bem-estar/minhas-reservas" className="dz-link">Minhas reservas</Link> você cancela e libera a vaga.</p>
        </aside>
      </div>
    </div>
  );
}
