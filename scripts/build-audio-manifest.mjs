// Monta os roteiros de narração a partir dos textos das práticas e dos conteúdos em áudio.
// Requer Node 22.18+ (leitura direta de .ts). Saída: scripts/.audio/manifest.json
// Quem sintetiza é scripts/synthesize_audio.py (voz neural + música), que mede cada fala e calcula as pausas.
import { mkdirSync, writeFileSync } from 'node:fs';
import { practices } from '../src/data/practices.ts';
import { contents } from '../src/data/contents.ts';

const SPOKEN_TITLE = {
  'respiracao-4-6': 'Respiração quatro, seis',
  'respiracao-4-7-8': 'Respiração quatro, sete, oito',
  'grounding-5-4-3-2-1': 'Grounding cinco, quatro, três, dois, um',
};

// "pronto(a)" -> "pronto ou pronta"
const gender = (s) => s.replace(/([A-Za-zÀ-ÿ]*?)o\(a\)/g, (m, r) => `${r}o ou ${r}a`).replace(/\(a\)/g, '');
const say = (s) => gender(s).replace(/&/g, ' e ');

const OUTRO = 'Você fez uma pausa. Retome quando estiver pronto ou pronta.';

function breath(p, total) {
  const b = p.breath;
  const phases = [['Inspire', b.inhale]];
  if (b.hold) phases.push(['Segure', b.hold]);
  phases.push(['Expire', b.exhale]);
  if (b.holdOut) phases.push(['Pause', b.holdOut]);
  return {
    kind: 'breath',
    total,
    intro: say(`Vamos praticar ${SPOKEN_TITLE[p.slug] ?? p.title}. Sente-se com os pés no chão e solte os ombros. Siga a minha voz e, se preferir, faça no seu ritmo.`),
    phases,
    outro: say(`Volte à respiração natural. ${OUTRO}`),
  };
}

function steps(p, total) {
  return {
    kind: 'steps',
    total,
    intro: say(`Vamos praticar: ${SPOKEN_TITLE[p.slug] ?? p.title}. Fique na posição que for confortável e faça no seu ritmo.`),
    steps: p.steps.map(say),
    outro: say(OUTRO),
  };
}

const files = [];
for (const p of practices) {
  if (!p.format.includes('audio')) continue;
  for (const d of p.durations) files.push({ file: `${p.slug}-${d}`, ...(p.breath ? breath(p, d) : steps(p, d)) });
}
for (const c of contents) {
  if (c.type === 'audio' && c.transcript) files.push({ file: `conteudo-${c.slug}`, kind: 'text', text: say(c.transcript) });
}

mkdirSync(new URL('./.audio/', import.meta.url), { recursive: true });
writeFileSync(new URL('./.audio/manifest.json', import.meta.url), JSON.stringify(files, null, 1));
console.log(`${files.length} narrações`);
