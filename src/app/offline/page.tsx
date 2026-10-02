import type { Metadata } from 'next';
import { Button } from '@/components/ui/primitives';

export const metadata: Metadata = { title: 'Sem conexão' };

export default function Offline() {
  return (
    <div className="pg-wrap pg-page">
      <div className="pg-pagehead">
        <p className="pg-over">Sem conexão</p>
        <h1 className="pg-h1 pg-h1-inner">Você está sem internet.</h1>
        <p className="pg-lead">Tudo bem. As telas que você já abriu continuam disponíveis. Respire e tente de novo quando a conexão voltar.</p>
        <div className="dz-controls" style={{ justifyContent: 'flex-start', marginTop: 16 }}>
          <Button variant="primary" href="/app">Ir para o início</Button>
        </div>
      </div>
    </div>
  );
}
