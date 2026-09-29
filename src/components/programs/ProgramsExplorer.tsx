'use client';

import { useMemo, useState } from 'react';
import { filterPrograms, programCities, programs } from '@/data/programs';
import { REGIONS } from '@/data/places';
import { Field, FilterChips, SelectField } from '@/components/ui/forms';
import { Button, EmptyState } from '@/components/ui/primitives';
import { ProgramCard } from './ProgramCard';

const PAGE = 12;
const ALL = 'Todos os municípios';
const KINDS = ['Programas e ações', 'Unidades SUS (CNES)'] as const;

export function ProgramsExplorer() {
  const [region, setRegion] = useState<string | null>(null);
  const [city, setCity] = useState(ALL);
  const [kind, setKind] = useState<(typeof KINDS)[number] | null>(null);
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE);

  const cities = useMemo(() => [ALL, ...programCities(region)], [region]);
  const cityValue = cities.includes(city) ? city : ALL;
  const list = filterPrograms(programs, { region, city: cityValue === ALL ? null : cityValue, kind, query });
  const visible = list.slice(0, shown);
  const touch = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setShown(PAGE); };
  const active = Boolean(region || cityValue !== ALL || kind || query);

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <div className="pg-filters">
        <div className="pg-toolbar">
          <div style={{ flex: '1 1 280px' }}>
            <Field label="Buscar" type="search" value={query} onChange={(e) => touch(setQuery)(e.target.value)} placeholder="Ex.: yoga, meditação, auriculoterapia" />
          </div>
          <div style={{ flex: '1 1 240px' }}>
            <SelectField label="Município" value={cityValue} options={cities} onChange={touch(setCity)} />
          </div>
        </div>
        <FilterChips label="Região" options={REGIONS} value={region} onChange={touch((v: string | string[] | null) => { setRegion(v as string | null); setCity(ALL); })} />
        <FilterChips label="Tipo de registro" options={KINDS} value={kind} onChange={touch((v: string | string[] | null) => setKind(v as (typeof KINDS)[number] | null))} />
        {active ? (
          <div>
            <Button variant="quiet" icon="x" onClick={() => { setRegion(null); setCity(ALL); setKind(null); setQuery(''); setShown(PAGE); }}>
              Limpar filtros
            </Button>
          </div>
        ) : null}
      </div>

      <p className="pg-count" role="status" aria-live="polite">
        {list.length === 1 ? '1 registro encontrado' : `${list.length} registros encontrados`} de {programs.length}
      </p>

      {list.length ? (
        <>
          <ul className="pg-grid2 mp-cards">
            {visible.map((p) => (
              <li key={p.id}>
                <ProgramCard program={p} />
              </li>
            ))}
          </ul>
          {visible.length < list.length ? (
            <div className="dz-controls">
              <Button variant="secondary" icon="plus" onClick={() => setShown(shown + PAGE)}>
                Mostrar mais ({list.length - visible.length})
              </Button>
            </div>
          ) : null}
        </>
      ) : (
        <EmptyState icon="search" title="Nenhum registro com esses filtros">
          Tente outro município ou outro termo.
        </EmptyState>
      )}
    </div>
  );
}
