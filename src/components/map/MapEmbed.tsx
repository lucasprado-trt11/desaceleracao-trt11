'use client';

import { embedUrl } from '@/data/places';
import { KEYS, useStored } from '@/lib/storage';
import { Button, Notice } from '@/components/ui/primitives';

/**
 * Mapa real do Google Maps, incorporado a partir do termo de busca do link da planilha.
 * O Google só é contatado depois que a pessoa ativa o mapa (uma vez; a escolha fica neste navegador).
 */
export function MapEmbed({ query, title, mapsUrl, height = 420 }: { query: string; title: string; mapsUrl?: string; height?: number }) {
  const [consent, setConsent] = useStored<boolean>(KEYS.mapConsent, false);

  if (!consent)
    return (
      <div className="map-gate" style={{ minHeight: height }}>
        <Notice tone="privacy" title="Mapa do Google Maps">
          Para mostrar o mapa, o seu navegador vai se conectar ao Google. Isso só acontece depois que você ativar.
        </Notice>
        <div className="dz-controls">
          <Button variant="primary" icon="map" onClick={() => setConsent(true)}>
            Ativar o mapa
          </Button>
          {mapsUrl ? (
            <Button variant="secondary" icon="external-link" external href={mapsUrl}>
              Abrir no Google Maps
            </Button>
          ) : null}
        </div>
      </div>
    );

  return (
    <div className="map-frame" style={{ height }}>
      <iframe
        key={query}
        title={`Mapa: ${title}`}
        src={embedUrl(query)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}
