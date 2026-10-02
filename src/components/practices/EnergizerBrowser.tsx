'use client';

import { useState } from 'react';
import { energizers, filterEnergizers, type Energizer } from '@/data/energizers';
import { Field, Switch } from '@/components/ui/forms';
import { Icon } from '@/components/ui/Icon';
import { EmptyState, Tag } from '@/components/ui/primitives';

function Card({ e }: { e: Energizer }) {
  return (
    <article className="dz-card dz-point place-card">
      <div className="dz-point-head">
        <span className="dz-point-pin dz-tone-terra">
          <Icon name="sparkle" size={22} />
        </span>
        <div>
          <h3 className="dz-card-title">{e.title}</h3>
          <p className="dz-caption dz-muted">{e.setting ?? 'Contexto não indicado pela fonte'}</p>
        </div>
      </div>
      <p className="dz-card-text">{e.what}</p>
      <div className="dz-tags-row">
        {e.duration ? <Tag tone="river" icon="clock">{e.duration}</Tag> : <Tag>Duração não indicada</Tag>}
        {e.materials.length === 0 ? <Tag tone="forest">Sem material</Tag> : null}
      </div>
      <dl className="place-dl">
        {e.materials.length ? (<><dt>Materiais</dt><dd>{e.materials.join(', ')}</dd></>) : null}
        {e.optionalMaterials?.length ? (<><dt>Opcional</dt><dd>{e.optionalMaterials.join(', ')}</dd></>) : null}
        <dt>Benefício</dt>
        <dd>{e.benefit}</dd>
      </dl>
    </article>
  );
}

export function EnergizerBrowser() {
  const [query, setQuery] = useState('');
  const [noMaterials, setNoMaterials] = useState(false);
  const [withDuration, setWithDuration] = useState(false);
  const [online, setOnline] = useState(false);
  const list = filterEnergizers(energizers, { query, noMaterials, withDuration, online });

  return (
    <div className="pg-stack" style={{ gap: 'var(--space-8)' }}>
      <div className="pg-filters">
        <Field label="Buscar atividade" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ex.: música, caminhar, elogio" />
        <Switch checked={noMaterials} onChange={setNoMaterials}>Sem material</Switch>
        <Switch checked={withDuration} onChange={setWithDuration}>Só com duração indicada</Switch>
        <Switch checked={online} onChange={setOnline}>Pode ser online</Switch>
      </div>
      <p className="pg-count" role="status" aria-live="polite">
        {list.length === 1 ? '1 atividade' : `${list.length} atividades`} de {energizers.length}
      </p>
      {list.length ? (
        <ul className="pg-grid2 mp-cards">
          {list.map((e) => (
            <li key={e.id}>
              <Card e={e} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState icon="search" title="Nenhuma atividade com esses filtros">Tente desligar um filtro.</EmptyState>
      )}
    </div>
  );
}
