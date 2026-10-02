import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { EnergizerBrowser } from '@/components/practices/EnergizerBrowser';
import { Notice } from '@/components/ui/primitives';
import { ENERGIZERS_SOURCE, energizers } from '@/data/energizers';

export const metadata: Metadata = { title: 'Pausas energizantes' };

export default function PausasEnergizantes() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead
        over="Pausar agora"
        overColor="var(--terra-ink)"
        title="Pausas energizantes"
        lead={`${energizers.length} ideias de atividades para mexer o corpo, brincar e se conectar com as pessoas, sozinho(a) ou em grupo. Desacelerar também pode ser leve e divertido.`}
      />
      <Notice tone="health">
        Faça apenas o que for confortável para o seu corpo e respeite os seus limites. Estas ideias não substituem orientação médica ou profissional, e o portal não mede nem compara ninguém.
      </Notice>
      <EnergizerBrowser />
      <section className="pg-prose" aria-labelledby="fonte">
        <h2 id="fonte">Fonte</h2>
        <p>
          Atividades adaptadas e traduzidas, com palavras próprias, do recurso{' '}
          <a className="dz-link" href={ENERGIZERS_SOURCE.url} target="_blank" rel="noopener noreferrer">
            {ENERGIZERS_SOURCE.title}
          </a>
          , de {ENERGIZERS_SOURCE.publisher}. Duração, materiais e benefícios são os que a fonte indica; onde ela não informa, o portal também não. Duas atividades da fonte, que registram nomes por uso de escadas e medem distância com pedômetro, não foram incluídas porque este portal não mede nem compara pessoas.
        </p>
      </section>
    </div>
  );
}
