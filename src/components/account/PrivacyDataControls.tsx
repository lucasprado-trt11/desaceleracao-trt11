'use client';

import { useState } from 'react';
import { KEYS, clearAllLocalData, writeStored } from '@/lib/storage';
import { Button } from '@/components/ui/primitives';

const ITEMS: { key: keyof typeof KEYS; label: string }[] = [
  { key: 'brainDump', label: 'Texto do descarregar a mente' },
  { key: 'favorites', label: 'Favoritos' },
  { key: 'bookings', label: 'Reservas simuladas' },
  { key: 'mapConsent', label: 'Autorização para carregar o mapa do Google' },
  { key: 'prefs', label: 'Preferências de acessibilidade' },
];

/** Apaga dados locais, item a item ou tudo. */
export function PrivacyDataControls() {
  const [msg, setMsg] = useState('');
  return (
    <section className="rm-panel" aria-labelledby="dados-t">
      <h2 id="dados-t" className="pg-h3">Apagar dados deste dispositivo</h2>
      <ul className="bk-list">
        {ITEMS.map((i) => (
          <li key={i.key} className="dz-card bk-item">
            <span>{i.label}</span>
            <Button variant="secondary" size="sm" icon="trash-2" onClick={() => { writeStored(KEYS[i.key], null); setMsg(`${i.label}: apagado.`); }} aria-label={`Apagar: ${i.label}`}>
              Apagar
            </Button>
          </li>
        ))}
      </ul>
      <div>
        <Button variant="primary" icon="trash-2" onClick={() => { clearAllLocalData(); setMsg('Todos os dados deste dispositivo foram apagados.'); }}>
          Apagar tudo
        </Button>
      </div>
      <p role="status" aria-live="polite" className="dz-hint">{msg}</p>
    </section>
  );
}
