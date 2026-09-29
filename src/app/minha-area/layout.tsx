import type { ReactNode } from 'react';
import { AccountNav } from '@/components/account/AccountNav';
import { PageHead } from '@/components/layout/PageChrome';

export default function MinhaAreaLayout({ children }: { children: ReactNode }) {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Minha área" title="Escolha o que faz sentido para este momento" lead="Você pode retomar quando quiser." />
      <AccountNav />
      {children}
    </div>
  );
}
