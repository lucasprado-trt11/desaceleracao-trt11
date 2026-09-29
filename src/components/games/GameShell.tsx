import type { ReactNode } from 'react';
import { Breadcrumb, PageHead } from '@/components/layout/PageChrome';
import { Notice } from '@/components/ui/primitives';

export function GameShell({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="pg-wrap pg-page">
      <div>
        <div style={{ paddingTop: 'var(--space-8)' }}>
          <Breadcrumb items={[{ label: 'Jogar e focar', href: '/jogar-e-focar' }, { label: title }]} />
        </div>
        <PageHead over="Jogar e focar" title={title} lead={lead} />
      </div>
      {children}
      <Notice tone="info" title="Sem pontos, sem ranking">
        Este jogo não guarda resultados nem mede desempenho. Funciona com teclado, toque e leitores de tela, e você pode reduzir animações e sons nas preferências de acessibilidade.
      </Notice>
    </div>
  );
}
