import type { SortItem } from '@/components/brain-dump/SortBoard';

export const GUIDED_QUESTIONS = [
  'O que preciso lembrar?',
  'O que está me preocupando?',
  'O que está pendente?',
  'O que estou tentando resolver ao mesmo tempo?',
  'O que pode esperar?',
  'O que depende de outra pessoa?',
  'O que não precisa ser resolvido agora?',
  'Qual é a menor próxima ação possível?',
];

export const WRITE_MODES = ['2 minutos', '5 minutos', 'Livre', 'Perguntas guiadas'] as const;
export type WriteMode = (typeof WRITE_MODES)[number];

/** Transforma o texto em cartões (uma linha = um cartão). Ignora linhas vazias e as perguntas guiadas. */
export function textToItems(text: string, existing: SortItem[] = []): SortItem[] {
  const known = new Set(existing.map((i) => i.text.trim().toLowerCase()));
  const questions = new Set(GUIDED_QUESTIONS.map((q) => q.toLowerCase()));
  const fresh: SortItem[] = [];
  text
    .split(/\r?\n/)
    .map((l) => l.replace(/^\s*(?:[-*•]|\d+[.)])\s+/, '').trim())
    .filter((l) => l.length > 0 && !questions.has(l.toLowerCase()))
    .forEach((l, i) => {
      const key = l.toLowerCase();
      if (known.has(key)) return;
      known.add(key);
      fresh.push({ id: `i${Date.now().toString(36)}${i}${Math.random().toString(36).slice(2, 5)}`, text: l, category: 'unclassified' });
    });
  return [...existing, ...fresh];
}

export type StoredDump = { text: string; items: SortItem[] };
