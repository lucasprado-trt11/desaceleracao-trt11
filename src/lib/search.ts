import { contents } from '@/data/contents';
import { normalize, practices } from '@/data/practices';
import { places } from '@/data/places';
import { programs } from '@/data/programs';
import { energizers } from '@/data/energizers';

export type SearchHit = { kind: 'Prática' | 'Conteúdo' | 'Lugar' | 'Prática gratuita' | 'Pausa energizante'; title: string; text: string; href: string };

/** Busca local, sem enviar termos a nenhum serviço. */
export function searchAll(query: string): SearchHit[] {
  const q = normalize(query.trim());
  if (!q) return [];
  const has = (s: string) => normalize(s).includes(q);
  return [
    ...practices.filter((p) => has(`${p.title} ${p.shortDescription} ${p.category}`)).map((p) => ({ kind: 'Prática' as const, title: p.title, text: p.shortDescription, href: `/pausar-agora/${p.slug}` })),
    ...contents.filter((c) => has(`${c.title} ${c.excerpt} ${c.tags.join(' ')}`)).map((c) => ({ kind: 'Conteúdo' as const, title: c.title, text: c.excerpt, href: `/conteudos/${c.slug}` })),
    ...energizers.filter((e) => has(`${e.title} ${e.what}`)).map((e) => ({ kind: 'Pausa energizante' as const, title: e.title, text: e.what, href: '/pausas-energizantes' })),
    ...places.filter((m) => has(`${m.name} ${m.city} ${m.category} ${m.why}`)).map((m) => ({ kind: 'Lugar' as const, title: m.name, text: `${m.city} (${m.uf}) · ${m.why}`, href: `/mapa/${m.slug}` })),
    ...programs.filter((g) => has(`${g.name} ${g.city} ${g.practices}`)).map((g) => ({ kind: 'Prática gratuita' as const, title: g.name, text: `${g.city} (${g.uf}) · ${g.practices}`, href: `/praticas-gratuitas/${g.slug}` })),
  ];
}
