import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { ProgramsExplorer } from '@/components/programs/ProgramsExplorer';
import { Notice } from '@/components/ui/primitives';
import { namedPrograms, programs } from '@/data/programs';

export const metadata: Metadata = { title: 'Práticas gratuitas' };

export default function PraticasGratuitas() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead
        over="Práticas gratuitas"
        overColor="var(--river)"
        title="Onde praticar de graça em Manaus, Boa Vista e no interior"
        lead={`${programs.length} registros: ${namedPrograms.length} programas e ações citados pelas fontes e ${programs.length - namedPrograms.length} unidades do SUS com serviço de práticas integrativas (PICS) cadastrado no CNES.`}
      />
      <Notice tone="warning" title="Como ler estes registros">
        Um cadastro no CNES confirma que a unidade tem o serviço de PICS, mas não garante a modalidade, o dia ou o horário. Cada ficha mostra o status de verificação e a fonte. Confirme com a unidade antes de ir.
      </Notice>
      <ProgramsExplorer />
    </div>
  );
}
