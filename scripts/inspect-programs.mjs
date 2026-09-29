import { readFileSync } from 'node:fs';
import { parseCsv } from './lib/csv.mjs';

const d = parseCsv(readFileSync('data/source/praticas_gratuitas.csv', 'utf8'));
for (const r of d.filter((r) => r['Tipo de oferta'] !== 'SUS / estabelecimento CNES')) {
  console.log(
    JSON.stringify({
      id: r.ID, reg: r['Região'], mun: r['Município'], esp: r['Espaço / programa'], tipo: r['Tipo de oferta'],
      prat: r['Práticas identificadas'], pub: r['Público / critérios'], acesso: r['Como acessar'], grat: r['Gratuidade'],
      ver: r['Status da verificação'], ig: r['Instagram'], cuid: r['Cuidados editoriais'], url: r['URL da fonte'].slice(0, 70),
    }),
  );
}
const cn = d.filter((r) => r['Tipo de oferta'] === 'SUS / estabelecimento CNES');
console.log('CNES', cn.length, JSON.stringify(cn.reduce((m, r) => ((m[r['Município']] = (m[r['Município']] || 0) + 1), m), {})));
console.log('sem maps', d.filter((r) => !r['Google Maps']).length, 'sem url fonte', d.filter((r) => !r['URL da fonte']).length, 'sem cnes', cn.filter((r) => !r.CNES).length);
