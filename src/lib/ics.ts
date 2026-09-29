import type { Booking } from '@/data/types';

const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');

/** iCalendar de uma reserva, em horário local flutuante. Nenhum serviço externo é usado. */
export function bookingToIcs(b: Booking) {
  const d = b.date.replace(/-/g, '');
  const t = (x: string) => `${x.replace(':', '')}00`;
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TRT11//Desacelera(ACAO)//PT-BR',
    'BEGIN:VEVENT',
    `UID:${b.id}@desacelera.demo`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')}`,
    `DTSTART:${d}T${t(b.startTime)}`,
    `DTEND:${d}T${t(b.endTime)}`,
    `SUMMARY:${esc(`Sala de Bem-Estar (demonstrativo) — ${b.modality}`)}`,
    `LOCATION:${esc(b.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function downloadFile(name: string, content: string, type: string) {
  const url = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
