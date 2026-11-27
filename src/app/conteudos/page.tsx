import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ContentBrowser } from '@/components/content/ContentBrowser';
import { PageHead } from '@/components/layout/PageChrome';

export const metadata: Metadata = { title: 'Conteúdos' };

export default function Conteudos() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Conteúdos" title="Para ler, ouvir e guardar" lead="Textos, áudios, checklists e quizzes sobre pausas, organização da mente e trabalho sustentável. Tudo com transcrição." />
      <Suspense>
        <ContentBrowser />
      </Suspense>
    </div>
  );
}
