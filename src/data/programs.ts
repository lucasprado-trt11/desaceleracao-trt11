import raw from './generated/programs.json';
import { norm } from './places';

/** Registro de `data/source/praticas_gratuitas.csv`. Textos copiados literalmente da planilha. */
export type Program = {
  id: string;
  slug: string;
  region: 'Manaus' | 'Boa Vista' | 'Interior do Amazonas';
  city: string;
  uf: string;
  name: string;
  offerType: string;
  practices: string;
  audience: string;
  howToAccess: string;
  free: string;
  verification: string;
  mapsUrl: string;
  mapQuery: string;
  instagram: string | null;
  sourceName: string;
  sourceUrl: string;
  cnes: string | null;
  notes: string;
};

export const programs = raw as Program[];

const CNES_TYPE = 'SUS / estabelecimento CNES';

/** Estabelecimento com serviço de PICS cadastrado no CNES (a modalidade e a agenda devem ser confirmadas). */
export const isCnesUnit = (p: Program) => p.offerType === CNES_TYPE;

/** Programas e ações citados nominalmente nas fontes (todo registro que não é cadastro CNES). */
export const namedPrograms = programs.filter((p) => !isCnesUnit(p));

/** Registros com natureza de evento, ação itinerante, grupo, programa semanal ou curso: alimentam a página Agenda. */
const AGENDA_TYPES = ['SUS / programa semanal', 'Evento público eventual', 'Ação pública itinerante', 'SUS / grupo regular', 'Comunitário / curso'];
export const agendaPrograms = programs.filter((p) => AGENDA_TYPES.includes(p.offerType));

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}

export function programCities(region?: string | null) {
  return Array.from(new Set(programs.filter((p) => !region || p.region === region).map((p) => p.city))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export type ProgramFilters = { region?: string | null; city?: string | null; kind?: 'Programas e ações' | 'Unidades SUS (CNES)' | null; query?: string };

export function filterPrograms(list: Program[], f: ProgramFilters) {
  const q = f.query ? norm(f.query) : '';
  return list.filter((p) => {
    if (f.region && p.region !== f.region) return false;
    if (f.city && p.city !== f.city) return false;
    if (f.kind === 'Unidades SUS (CNES)' && !isCnesUnit(p)) return false;
    if (f.kind === 'Programas e ações' && isCnesUnit(p)) return false;
    if (q && !norm(`${p.name} ${p.city} ${p.practices} ${p.offerType}`).includes(q)) return false;
    return true;
  });
}
