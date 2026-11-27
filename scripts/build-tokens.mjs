// Gera src/styles/tokens.css a partir de src/design/tokens.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(root, 'src/design/tokens.json'), 'utf8'));
const themes = t.color.themes.map((x) => x.id);
const first = themes[0];

const val = (v, theme) => {
  const raw = typeof v === 'string' ? v : (v[theme] ?? v[first]);
  return raw.replace(/^\{(.+)\}$/, 'var(--$1)');
};
const rem = (v) => v.replace(/(-?[\d.]+)px/g, (_, n) => `${+(n / 16).toFixed(4)}rem`);

const blocks = Object.fromEntries(themes.map((id) => [id, []]));
for (const tk of t.color.tokens) for (const id of themes) blocks[id].push(`  --${tk.name}: ${val(tk.value, id)};`);
for (const tk of t.shadow.tokens) for (const id of themes) blocks[id].push(`  --${tk.name}: ${val(tk.value, id)};`);

const shared = [];
shared.push(`  --font-sans: ${t.type.families.sans};`);
shared.push(`  --font-serif: ${t.type.families.serif};`);
for (const fam of ['spacing', 'radius', 'layout'])
  for (const tk of t[fam].tokens) shared.push(`  --${tk.name}: ${tk.value};`);

const fontFace = t.type.fonts
  .map((f) => `@font-face {\n  font-family: "${f.family}";\n  src: url("${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/${f.file}") format("woff2");\n  font-weight: ${f.weight};\n  font-style: ${f.style};\n  font-display: swap;\n}`)
  .join('\n');

let css = `/* GERADO por scripts/build-tokens.mjs a partir de src/design/tokens.json — não edite. */\n${fontFace}\n\n`;
css += `:root {\n${shared.join('\n')}\n${blocks[first].join('\n')}\n}\n`;
css += `[data-theme="dark"] {\n${blocks.dark.join('\n')}\n  color-scheme: dark;\n}\n`;
css += `[data-theme="contraste"] {\n${blocks.contraste.join('\n')}\n}\n`;
css += `\n/* Escala tipográfica (rem: respeita o controle de tamanho do texto) */\n:root {\n`;
for (const g of t.type.groups) for (const s of g.styles) {
  css += `  --fs-${s.name}: ${rem(s.fontSize)};\n  --lh-${s.name}: ${rem(s.lineHeight)};\n`;
}
css += `}\n`;
writeFileSync(join(root, 'src/styles/tokens.css'), css);
console.log('tokens.css gerado');
