import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { PlacesExplorer } from '@/components/map/PlacesExplorer';
import { places } from '@/data/places';

export const metadata: Metadata = { title: 'Mapa' };

export default function Mapa() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead
        over="Mapa Desacelera(AÇÃO)"
        overColor="var(--forest)"
        title="Encontre tempo, natureza, cultura e respiro perto de você"
        lead={`${places.length} lugares reais em Manaus, Boa Vista e no interior do Amazonas, cada um com mapa, cuidados de acesso e a fonte da informação.`}
      />
      <PlacesExplorer />
    </div>
  );
}
