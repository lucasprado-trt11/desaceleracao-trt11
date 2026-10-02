import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { availableCount, firstBookableDate, isWeekday, parseIso, slotsFor } from '@/data/booking';
import { contents, filterContents } from '@/data/contents';
import { CATEGORY_WORDS, embedUrl, filterPlaces, placeCities, places } from '@/data/places';
import { energizers, filterEnergizers } from '@/data/energizers';
import { filterPractices, practiceOfTheDay, practices } from '@/data/practices';
import { agendaPrograms, filterPrograms, isCnesUnit, namedPrograms, programs } from '@/data/programs';
import { searchAll } from '@/lib/search';
import { parseCsv } from '../scripts/lib/csv.mjs';

describe('práticas guiadas', () => {
  it('tem ao menos dez práticas, todas com passos, transcrição e duração', () => {
    expect(practices.length).toBeGreaterThanOrEqual(10);
    for (const p of practices) {
      expect(p.steps.length).toBeGreaterThan(0);
      expect(p.transcript.length).toBeGreaterThan(20);
      expect(p.durations.length).toBeGreaterThan(0);
    }
  });

  it('filtra por duração, necessidade e contexto', () => {
    const umMinuto = filterPractices(practices, { duration: '1 min' }).map((p) => p.slug);
    expect(umMinuto).toContain('pausa-visual');
    expect(umMinuto).toContain('pausa-para-agua');
    expect(filterPractices(practices, { duration: '30 s' }).map((p) => p.slug)).toEqual(['relaxar-mandibula-e-maos']);
    expect(filterPractices(practices, { needs: ['encerrar'] }).map((p) => p.slug)).toContain('meditacao-de-encerramento');
    const silenciosas = filterPractices(practices, { contexts: ['silenciosa', 'compartilhado'] });
    expect(silenciosas.every((p) => p.contexts.includes('silenciosa') && p.contexts.includes('compartilhado'))).toBe(true);
    expect(filterPractices(practices, { query: 'respiracao' }).length).toBeGreaterThanOrEqual(2);
  });

  it('a prática do dia é determinística e de respiração', () => {
    const d = new Date('2026-10-01T12:00:00Z');
    expect(practiceOfTheDay(d).slug).toBe(practiceOfTheDay(d).slug);
    expect(practiceOfTheDay(d).breath).toBeDefined();
  });
});

describe('lugares (data/source/lugares_desaceleracao.csv)', () => {
  const csv = parseCsv(readFileSync('data/source/lugares_desaceleracao.csv', 'utf8')) as Record<string, string>[];

  it('reproduz a planilha sem perder nem criar registros', () => {
    expect(places).toHaveLength(csv.length);
    csv.forEach((row, i) => {
      expect(places[i].name).toBe(row['Lugar']);
      expect(places[i].city).toBe(row['Município']);
      expect(places[i].why).toBe(row['Por que combina com desaceleração']);
      expect(places[i].mapsUrl).toBe(row['Google Maps']);
      expect(places[i].sourceUrl).toBe(row['URL da fonte']);
    });
  });

  it('todo lugar tem mapa, fonte e status de verificação; slugs são únicos', () => {
    for (const p of places) {
      expect(p.mapsUrl).toMatch(/^https:\/\/www\.google\.com\/maps\/search\//);
      expect(p.mapQuery.length).toBeGreaterThan(3);
      expect(p.sourceUrl).toMatch(/^https?:\/\//);
      expect(p.verification.length).toBeGreaterThan(10);
    }
    expect(new Set(places.map((p) => p.slug)).size).toBe(places.length);
  });

  it('filtra por região, município, palavra da categoria, texto e Instagram', () => {
    expect(filterPlaces(places, { region: 'Boa Vista' })).toHaveLength(csv.filter((r) => r['Região do site'] === 'Boa Vista').length);
    expect(placeCities('Interior do Amazonas')).toContain('Presidente Figueiredo');
    expect(filterPlaces(places, { city: 'Presidente Figueiredo', word: 'Cachoeira' }).length).toBeGreaterThan(5);
    expect(filterPlaces(places, { query: 'MIRANTE' }).length).toBeGreaterThan(1);
    expect(filterPlaces(places, { onlyInstagram: true }).every((p) => p.instagram)).toBe(true);
    expect(CATEGORY_WORDS.every((w) => filterPlaces(places, { word: w }).length > 0)).toBe(true);
  });

  it('gera a URL do mapa incorporado a partir do link da planilha', () => {
    const u = embedUrl(places[0].mapQuery);
    expect(u).toContain('output=embed');
    expect(decodeURIComponent(u)).toContain('Museu da Amazônia');
  });
});

describe('práticas gratuitas (data/source/praticas_gratuitas.csv)', () => {
  const csv = parseCsv(readFileSync('data/source/praticas_gratuitas.csv', 'utf8')) as Record<string, string>[];

  it('reproduz a planilha e separa cadastros CNES de programas nomeados', () => {
    expect(programs).toHaveLength(csv.length);
    programs.forEach((p, i) => {
      expect(p.name).toBe(csv[i]['Espaço / programa']);
      expect(p.practices).toBe(csv[i]['Práticas identificadas']);
      expect(p.verification).toBe(csv[i]['Status da verificação']);
    });
    expect(namedPrograms.length + programs.filter(isCnesUnit).length).toBe(programs.length);
    expect(programs.filter(isCnesUnit).every((p) => p.cnes)).toBe(true);
  });

  it('a agenda contém só registros de evento, ação, grupo, programa semanal ou curso', () => {
    expect(agendaPrograms.length).toBeGreaterThan(0);
    expect(agendaPrograms.some(isCnesUnit)).toBe(false);
  });

  it('filtra por região, município, tipo e texto', () => {
    expect(filterPrograms(programs, { region: 'Manaus' }).every((p) => p.region === 'Manaus')).toBe(true);
    expect(filterPrograms(programs, { city: 'Manicore' })).toHaveLength(13);
    expect(filterPrograms(programs, { kind: 'Programas e ações' })).toHaveLength(namedPrograms.length);
    expect(filterPrograms(programs, { query: 'ioga' }).length).toBeGreaterThan(0);
  });
});

describe('pausas energizantes (fonte externa)', () => {
  it('traz 17 atividades, sem as duas de medição, e só dados que a fonte indica', () => {
    expect(energizers).toHaveLength(17);
    expect(energizers.some((e) => /Stairway|Walk or Wheel/.test(e.original))).toBe(false);
    expect(new Set(energizers.map((e) => e.slug)).size).toBe(17);
    expect(energizers.find((e) => e.original === 'Play Catch!')?.duration).toBe('10 a 15 minutos');
    expect(energizers.find((e) => e.original === 'Energy Shake')?.duration).toBeUndefined();
  });

  it('filtra por material, duração e modo online', () => {
    expect(filterEnergizers(energizers, { noMaterials: true }).every((e) => e.materials.length === 0)).toBe(true);
    expect(filterEnergizers(energizers, { withDuration: true }).every((e) => e.duration)).toBe(true);
    expect(filterEnergizers(energizers, { online: true }).map((e) => e.original)).toEqual(['Move to the Music!']);
    expect(filterEnergizers(energizers, { query: 'musica' }).length).toBeGreaterThan(0);
  });
});

describe('áudios', () => {
  it('toda prática com formato de áudio tem um MP3 por duração', () => {
    for (const p of practices.filter((x) => x.format.includes('audio'))) {
      for (const d of p.durations) expect(existsSync(`public/audio/${p.slug}-${d}.mp3`), `${p.slug}-${d}`).toBe(true);
    }
    for (const c of contents.filter((x) => x.type === 'audio')) expect(existsSync(`public/audio/conteudo-${c.slug}.mp3`)).toBe(true);
  });
});

describe('conteúdos', () => {
  it('tem as 12 pautas sugeridas e mais uma e filtros funcionais', () => {
    expect(contents).toHaveLength(13);
    expect(filterContents(contents, { format: 'Checklist' })).toHaveLength(2);
    expect(filterContents(contents, { editoria: 'Território e respiro' })).toHaveLength(2);
    expect(filterContents(contents, { maxMinutes: 3 }).every((c) => c.durationMinutes <= 3)).toBe(true);
    expect(filterContents(contents, { query: 'expediente' }).length).toBeGreaterThan(0);
  });

  it('conteúdos de áudio trazem transcrição', () => {
    for (const c of contents.filter((x) => x.type === 'audio')) expect(c.transcript).toBeTruthy();
  });
});

describe('Sala de Bem-Estar (simulação)', () => {
  it('gera horários determinísticos, só em dias úteis e marcados como demo', () => {
    const date = firstBookableDate(new Date('2026-09-28T10:00:00'));
    expect(isWeekday(parseIso(date))).toBe(true);
    const a = slotsFor(date, 'demo-manaus');
    expect(a).toEqual(slotsFor(date, 'demo-manaus'));
    expect(a.length).toBeGreaterThan(5);
    expect(a.every((s) => s.isDemo)).toBe(true);
    expect(slotsFor('2026-10-10', 'demo-manaus')).toEqual([]); // sábado
    expect(availableCount(date, 'demo-manaus')).toBeGreaterThan(0);
  });

  it('calcula o fim conforme a duração', () => {
    const s = slotsFor('2026-10-08', 'demo-manaus', 30).find((x) => x.startTime === '10:30');
    expect(s?.endTime).toBe('11:00');
  });
});

describe('busca', () => {
  it('encontra práticas, conteúdos, lugares e práticas gratuitas, sem acento', () => {
    const kinds = new Set(searchAll('respiracao').map((h) => h.kind));
    expect(kinds.has('Prática')).toBe(true);
    expect(searchAll('praca').some((h) => h.kind === 'Lugar')).toBe(true);
    expect(searchAll('ponta negra').some((h) => h.kind === 'Lugar')).toBe(true);
    expect(searchAll('auriculoterapia').some((h) => h.kind === 'Prática gratuita')).toBe(true);
    expect(searchAll('   ')).toEqual([]);
    expect(searchAll('xyzxyz')).toEqual([]);
  });
});
