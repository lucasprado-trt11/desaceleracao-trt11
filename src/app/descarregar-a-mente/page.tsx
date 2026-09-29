import type { Metadata } from 'next';
import { BrainDump } from '@/components/brain-dump/BrainDump';
import { PageHead } from '@/components/layout/PageChrome';

export const metadata: Metadata = { title: 'Descarregar a mente' };

export default function DescarregarAMente() {
  return (
    <div className="pg-wrap">
      <PageHead over="Descarregar a mente" overColor="var(--terra-ink)" title="O que está ocupando sua mente agora?" lead="Escreva sem organizar, sem corrigir e sem se cobrar. Apenas coloque para fora." />
      <div style={{ height: 'var(--space-10)' }} />
      <BrainDump />
    </div>
  );
}
