import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { PracticeCatalog } from '@/components/practices/PracticeCatalog';

export const metadata: Metadata = { title: 'Pausar agora' };

export default function PausarAgora() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Pausar agora" title="Encontre uma pausa que caiba no seu momento" lead="Filtre por tempo, por como você está e por onde está. Todas as práticas funcionam sem áudio e em silêncio." />
      <PracticeCatalog />
    </div>
  );
}
