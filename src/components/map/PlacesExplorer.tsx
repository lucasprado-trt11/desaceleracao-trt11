'use client';

import { useMemo, useRef, useState } from 'react';
import { CATEGORY_WORDS, REGIONS, filterPlaces, placeCities, places, type Place } from '@/data/places';
import { Field, FilterChips, SelectField, Switch } from '@/components/ui/forms';
import { Button, EmptyState, Notice } from '@/components/ui/primitives';
import { MapEmbed } from './MapEmbed';
import { PlaceCard } from './PlaceCard';

const PAGE = 12;
const ALL = 'Todos os municípios';

function defaultQuery(region: string | null, city: string | null) {
  if (city) {
    const p = places.find((x) => x.city === city);
    return `${city}, ${p?.uf ?? ''}, Brasil`;
  }
  if (region === 'Manaus') return 'Manaus, AM, Brasil';
  if (region === 'Boa Vista') return 'Boa Vista, RR, Brasil';
  return 'Amazonas, Brasil';
}

export function PlacesExplorer() {
  const [region, setRegion] = useState<string | null>(null);
  const [city, setCity] = useState(ALL);
  const [word, setWord] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [onlyIg, setOnlyIg] = useState(false);
  const [shown, setShown] = useState(PAGE);
  const [selected, setSelected] = useState<Place | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  const cities = useMemo(() => [ALL, ...placeCities(region)], [region]);
  const cityValue = cities.includes(city) ? city : ALL;
  const list = filterPlaces(places, { region, city: cityValue === ALL ? null : cityValue, word, query, onlyInstagram: onlyIg });
  const visible = list.slice(0, shown);
  const reset = () => { setRegion(null); setCity(ALL); setWord(null); setQuery(''); setOnlyIg(false); setShown(PAGE); setSelected(null); };
  const touch = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setShown(PAGE); setSelected(null); };
  const active = Boolean(region || cityValue !== ALL || word || query || onlyIg);

  const showMap = (p: Place) => {
    setSelected(p);
    panel.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  };

  const mapQuery = selected ? selected.mapQuery : defaultQuery(region, cityValue === ALL ? null : cityValue);
  const mapTitle = selected ? selected.name : mapQuery.replace(', Brasil', '');
  const mapsUrl = selected ? selected.mapsUrl : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <div className="pg-filters">
        <div className="pg-toolbar">
          <div style={{ flex: '1 1 280px' }}>
            <Field label="Buscar lugar" type="search" value={query} onChange={(e) => touch(setQuery)(e.target.value)} placeholder="Ex.: parque, museu, cachoeira" />
          </div>
          <div style={{ flex: '1 1 240px' }}>
            <SelectField label="Município" value={cityValue} options={cities} onChange={touch(setCity)} />
          </div>
        </div>
        <FilterChips label="Região" options={REGIONS} value={region} onChange={touch((v: string | string[] | null) => { setRegion(v as string | null); setCity(ALL); })} />
        <FilterChips label="Tipo (palavra que aparece na categoria)" options={CATEGORY_WORDS} value={word} onChange={touch((v: string | string[] | null) => setWord(v as string | null))} />
        <Switch checked={onlyIg} onChange={touch(setOnlyIg)}>
          Só lugares com Instagram na planilha
        </Switch>
        {active ? (
          <div>
            <Button variant="quiet" icon="x" onClick={reset}>
              Limpar filtros
            </Button>
          </div>
        ) : null}
      </div>

      <p className="pg-count" role="status" aria-live="polite">
        {list.length === 1 ? '1 lugar encontrado' : `${list.length} lugares encontrados`} de {places.length}
      </p>

      {list.length === 0 ? (
        <EmptyState icon="map-pin" title="Nenhum lugar com esses filtros">
          Tente remover um filtro ou trocar o município.
        </EmptyState>
      ) : (
        <div className="mp-layout">
          <ul className="mp-list mp-list-tall" aria-label="Lugares">
            {visible.map((p) => (
              <li key={p.id}>
                <PlaceCard place={p} selected={selected?.id === p.id} onShowMap={showMap} />
              </li>
            ))}
            {visible.length < list.length ? (
              <li>
                <Button variant="secondary" icon="plus" onClick={() => setShown(shown + PAGE)}>
                  Mostrar mais ({list.length - visible.length})
                </Button>
              </li>
            ) : null}
          </ul>
          <div ref={panel} className="mp-sticky">
            <h2 className="pg-h3" aria-live="polite">{mapTitle}</h2>
            <MapEmbed query={mapQuery} title={mapTitle} mapsUrl={mapsUrl} height={460} />
            <Notice tone="warning" title="Antes de ir">
              Os horários, ingressos e condições de cada lugar mudam. Confirme no perfil oficial e no site da fonte, que estão em cada ficha.
            </Notice>
          </div>
        </div>
      )}
    </div>
  );
}
