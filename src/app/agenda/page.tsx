import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { ProgramCard } from '@/components/programs/ProgramCard';
import { Notice } from '@/components/ui/primitives';
import { agendaPrograms } from '@/data/programs';

export const metadata: Metadata = { title: 'Agenda' };

export default function Agenda() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead
        over="Agenda"
        overColor="var(--terra-ink)"
        title="Programas, grupos e ações públicas"
        lead="Só aparece aqui o que as fontes documentam. Não há datas inventadas: para cada item, veja como acompanhar o calendário e o status de verificação."
      />
      <Notice tone="info" title="Sem calendário de datas ainda">
        As fontes disponíveis não trazem datas futuras confirmadas. Quando o TRT11 definir a fonte oficial de eventos, ela entra aqui. Até lá, siga os canais indicados em cada ficha.
      </Notice>
      <ul className="pg-grid2 mp-cards">
        {agendaPrograms.map((p) => (
          <li key={p.id}>
            <ProgramCard program={p} />
          </li>
        ))}
      </ul>
    </div>
  );
}
