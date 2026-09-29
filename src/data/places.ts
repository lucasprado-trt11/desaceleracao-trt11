import raw from './generated/places.json';

/** Lugar de `data/source/lugares_desaceleracao.csv`. Textos copiados literalmente da planilha. */
export type Place = {
  id: string;
  slug: string;
  region: 'Manaus' | 'Boa Vista' | 'Interior do Amazonas';
  city: string;
  uf: string;
  name: string;
  category: string;
  why: string;
  access: string;
  bestTime: string;
  priority: string;
  mapsUrl: string;
  mapQuery: string;
  instagram: string | null;
  sourceName: string;
  sourceUrl: string;
  verification: string;
};

export const places = raw as Place[];

export const REGIONS: Place['region'][] = ['Manaus', 'Boa Vista', 'Interior do Amazonas'];

/** Palavras que aparecem no campo "Categoria" da planilha; o filtro apenas procura a palavra no texto. */
export const CATEGORY_WORDS = ['Parque', 'Praça', 'Praia', 'Orla', 'Mirante', 'Cachoeira', 'Lagoa', 'Balneário', 'Trilha', 'Museu', 'Cultura', 'Patrimônio', 'Comunidade', 'Expedição'];

export const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export function getPlace(slug: string) {
  return places.find((p) => p.slug === slug);
}

export function placeCities(region?: string | null) {
  return Array.from(new Set(places.filter((p) => !region || p.region === region).map((p) => p.city))).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export type PlaceFilters = { region?: string | null; city?: string | null; word?: string | null; query?: string; onlyInstagram?: boolean };

export function filterPlaces(list: Place[], f: PlaceFilters) {
  const q = f.query ? norm(f.query) : '';
  return list.filter((p) => {
    if (f.region && p.region !== f.region) return false;
    if (f.city && p.city !== f.city) return false;
    if (f.word && !norm(p.category).includes(norm(f.word))) return false;
    if (f.onlyInstagram && !p.instagram) return false;
    if (q && !norm(`${p.name} ${p.city} ${p.category} ${p.why}`).includes(q)) return false;
    return true;
  });
}

/** URL de incorporação do Google Maps a partir do termo de busca do link fornecido na planilha. */
export function embedUrl(query: string) {
  return `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed&hl=pt-BR`;
}
