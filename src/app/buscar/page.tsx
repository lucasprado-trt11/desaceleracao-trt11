import type { Metadata } from 'next';
import { Suspense } from 'react';
import { PageHead } from '@/components/layout/PageChrome';
import { SearchResults } from '@/components/layout/SearchResults';

export const metadata: Metadata = { title: 'Buscar' };

export default function Buscar() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Buscar" title="O que você procura?" lead="Práticas, conteúdos, lugares e eventos. A busca acontece no seu navegador." />
      <Suspense fallback={null}>
        <SearchResults />
      </Suspense>
    </div>
  );
}
