import type { BookingSlot } from './types';

/**
 * Dados DEMONSTRATIVOS da Sala de Bem-Estar (isDemo: true).
 * Localização, capacidade, horários e regras oficiais dependem de decisão institucional.
 */
export const ROOM_LOCATIONS = [
  { id: 'demo-manaus', label: 'Sala de Bem-Estar — Manaus (local demonstrativo)' },
  { id: 'demo-boa-vista', label: 'Sala de Bem-Estar — Boa Vista (local demonstrativo)' },
];

export const MODALITIES = [
  'Pausa individual silenciosa',
  'Meditação individual',
  'Descanso breve',
  'Respiração ou relaxamento',
  'Alongamento leve',
  'Atividade coletiva orientada (quando disponível)',
];

export const DURATIONS = [15, 30, 45];

export const ROOM_RULES = [
  'Respeitar o horário reservado.',
  'Manter ambiente compatível com a modalidade escolhida.',
  'Usar fones quando necessário.',
  'Liberar a vaga em caso de desistência.',
  'Não utilizar o ambiente para reuniões de trabalho.',
  'Observar regras de convivência e acessibilidade.',
  'Procurar os serviços adequados em caso de necessidade de suporte em saúde.',
];

export const ROOM_HEALTH_NOTICE =
  'A Sala de Bem-Estar é um espaço de pausa e autocuidado. Ela não substitui atendimento médico, psicológico, de emergência ou os canais institucionais adequados.';

export const BASE_TIMES = ['08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '14:00', '14:30', '15:00', '15:30', '16:00'];

export function isoDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseIso(s: string) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function isWeekday(d: Date) {
  const w = d.getDay();
  return w !== 0 && w !== 6;
}

export function addMinutes(time: string, minutes: number) {
  const [h, m] = time.split(':').map(Number);
  const total = h * 60 + m + minutes;
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Gera os horários do dia de forma determinística (mesmos dados a cada acesso). */
export function slotsFor(date: string, location: string, durationMinutes = 15): BookingSlot[] {
  if (!isWeekday(parseIso(date))) return [];
  return BASE_TIMES.map((t) => ({
    id: `${location}|${date}|${t}`,
    date,
    startTime: t,
    endTime: addMinutes(t, durationMinutes),
    location,
    isAvailable: hash(`${location}${date}${t}`) % 10 > 3,
    isDemo: true,
  }));
}

export function availableCount(date: string, location: string) {
  return slotsFor(date, location).filter((s) => s.isAvailable).length;
}

/** Primeiro dia útil a partir de hoje (dia seguinte, para dar margem). */
export function firstBookableDate(from = new Date()) {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  while (!isWeekday(d)) d.setDate(d.getDate() + 1);
  return isoDate(d);
}

export const OCCUPANCY_DEMO = [
  { day: 'Segunda', percent: 62 },
  { day: 'Terça', percent: 48 },
  { day: 'Quarta', percent: 71 },
  { day: 'Quinta', percent: 55 },
  { day: 'Sexta', percent: 34 },
];

export const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
export const WEEKDAYS_FULL = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];

export function longDate(iso: string) {
  const d = parseIso(iso);
  return `${WEEKDAYS_FULL[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
}
