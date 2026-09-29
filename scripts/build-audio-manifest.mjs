// Monta os roteiros de narração (SSML) a partir dos textos das práticas e dos conteúdos em áudio.
// Requer Node 22.18+ (leitura direta de .ts). Saída: scripts/.audio/manifest.json
import { mkdirSync, writeFileSync } from 'node:fs';
import { practices } from '../src/data/practices.ts';
import { contents } from '../src/data/contents.ts';

const SPOKEN_TITLE = {
  'respiracao-4-6': 'Respiração quatro, seis',
  'grounding-5-4-3-2-1': 'Grounding cinco, quatro, três, dois, um',
};

const esc = (s) => s.replace(/&/g, ' e ').replace(/</g, '').replace(/>/g, '');
// "pronto(a)" -> "pronto ou pronta"
const gender = (s) => s.replace(/([A-Za-zÀ-ÿ]*?)o\(a\)/g, (m, r) => `${r}o ou ${r}a`).replace(/\(a\)/g, '');
const say = (s) => esc(gender(s));
// Milissegundos inteiros: o SAPI interpreta mal segundos com casa decimal em locale pt-BR.
const brk = (sec) => {
  // pausas longas são divididas para não estourar o limite de um único <break>
  let ms = Math.max(300, Math.round(sec * 1000));
  let out = '';
  while (ms > 0) {
    const part = Math.min(ms, 10000);
    out += `<break time="${part}ms"/>`;
    ms -= part;
  }
  return out;
};
const words = (s) => s.trim().split(/\s+/).length;
const WPS = 1.2; // palavras por segundo, medido com a voz Maria a -12% de velocidade

const wrap = (inner) =>
  `<speak version="1.0" xml:lang="pt-BR" xmlns="http://www.w3.org/2001/10/synthesis"><prosody rate="-12%">${inner}</prosody></speak>`;

function breathScript(p, total) {
  const b = p.breath;
  const phases = [['Inspire', b.inhale]];
  if (b.hold) phases.push(['Segure', b.hold]);
  phases.push(['Expire', b.exhale]);
  if (b.holdOut) phases.push(['Pause', b.holdOut]);
  const cycle = phases.reduce((a, [, s]) => a + s, 0);
  const intro = `Vamos praticar ${say(SPOKEN_TITLE[p.slug] ?? p.title)}. Sente-se com os pés no chão e solte os ombros. Siga a minha voz e, se preferir, faça no seu ritmo.`;
  const outro = 'Volte à respiração natural. Você fez uma pausa. Retome quando estiver pronto ou pronta.';
  const fixed = 32; // introdução + conclusão, medido
  const cycles = Math.max(1, Math.round((total - fixed) / cycle));
  let x = `${say(intro)}${brk(3)}`;
  for (let c = 0; c < cycles; c++) for (const [w, s] of phases) x += `${w}.${brk(s - 2.4)}`;
  x += `${brk(1)}${say(outro)}`;
  return wrap(x);
}

function stepsScript(p, total) {
  const intro = `Vamos praticar: ${say(SPOKEN_TITLE[p.slug] ?? p.title)}. Fique na posição que for confortável e faça no seu ritmo.`;
  const outro = 'Você fez uma pausa. Retome quando estiver pronto ou pronta.';
  const speech = p.steps.reduce((a, s) => a + words(s) / WPS, 0) + words(intro) / WPS + words(outro) / WPS;
  const gap = Math.max(2.5, (total - speech - 4) / p.steps.length);
  let x = `${say(intro)}${brk(2.5)}`;
  for (const s of p.steps) x += `${say(s)}${brk(gap)}`;
  x += say(outro);
  return wrap(x);
}

const files = [];
for (const p of practices) {
  if (!p.format.includes('audio')) continue;
  for (const d of p.durations) files.push({ file: `${p.slug}-${d}`, ssml: p.breath ? breathScript(p, d) : stepsScript(p, d) });
}
for (const c of contents) {
  if (c.type === 'audio' && c.transcript) files.push({ file: `conteudo-${c.slug}`, ssml: wrap(say(c.transcript)) });
}

mkdirSync(new URL('./.audio/', import.meta.url), { recursive: true });
writeFileSync(new URL('./.audio/manifest.json', import.meta.url), JSON.stringify(files, null, 1));
console.log(`${files.length} narrações:`, files.map((f) => f.file).join(', '));
