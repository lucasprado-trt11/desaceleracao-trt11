// Converte os CSVs de data/source em JSON tipado para o site. Nenhum campo é criado ou inferido:
// os textos são copiados literalmente; só se gera `slug` (a partir do nome) e `mapQuery` (extraído do link do Google Maps).
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { parseCsv } from './lib/csv.mjs';

const slugify = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const uniqueSlugs = (rows, nameOf) => {
  const seen = new Map();
  return rows.map((r) => {
    let s = slugify(nameOf(r));
    const n = (seen.get(s) ?? 0) + 1;
    seen.set(s, n);
    if (n > 1) s = `${s}-${r.ID}`;
    return s;
  });
};

const mapQuery = (url) => {
  try {
    return new URL(url).searchParams.get('query') ?? '';
  } catch {
    return '';
  }
};

const read = (f) => parseCsv(readFileSync(new URL(`../data/source/${f}`, import.meta.url), 'utf8'));

// ----- Lugares -----
const lugares = read('lugares_desaceleracao.csv');
const lugSlugs = uniqueSlugs(lugares, (r) => r['Lugar']);
const places = lugares.map((r, i) => ({
  id: `l${r.ID}`,
  slug: lugSlugs[i],
  region: r['Região do site'],
  city: r['Município'],
  uf: r['UF'],
  name: r['Lugar'],
  category: r['Categoria'],
  why: r['Por que combina com desaceleração'],
  access: r['Acesso / cuidados'],
  bestTime: r['Melhor uso ou período'],
  priority: r['Prioridade editorial'],
  mapsUrl: r['Google Maps'],
  mapQuery: mapQuery(r['Google Maps']),
  instagram: r['Instagram'] || null,
  sourceName: r['Fonte principal'],
  sourceUrl: r['URL da fonte'],
  verification: r['Verificação'],
}));

// ----- Práticas gratuitas -----
const praticas = read('praticas_gratuitas.csv');
const prgSlugs = uniqueSlugs(praticas, (r) => r['Espaço / programa']);
const programs = praticas.map((r, i) => ({
  id: `p${r.ID}`,
  slug: prgSlugs[i],
  region: r['Região'],
  city: r['Município'],
  uf: r['UF'],
  name: r['Espaço / programa'],
  offerType: r['Tipo de oferta'],
  practices: r['Práticas identificadas'],
  audience: r['Público / critérios'],
  howToAccess: r['Como acessar'],
  free: r['Gratuidade'],
  verification: r['Status da verificação'],
  mapsUrl: r['Google Maps'],
  mapQuery: mapQuery(r['Google Maps']),
  instagram: r['Instagram'] || null,
  sourceName: r['Fonte principal'],
  sourceUrl: r['URL da fonte'],
  cnes: r['CNES'] || null,
  notes: r['Cuidados editoriais'],
}));

mkdirSync(new URL('../src/data/generated/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/data/generated/places.json', import.meta.url), JSON.stringify(places, null, 1));
writeFileSync(new URL('../src/data/generated/programs.json', import.meta.url), JSON.stringify(programs, null, 1));
console.log(`places.json: ${places.length} · programs.json: ${programs.length}`);
