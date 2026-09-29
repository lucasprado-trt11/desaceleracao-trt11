import { Button } from '@/components/ui/primitives';

export default function NotFound() {
  return (
    <div className="pg-wrap pg-page">
      <div className="pg-pagehead">
        <p className="pg-over">Página não encontrada</p>
        <h1 className="pg-h1 pg-h1-inner">Não achamos esse caminho.</h1>
        <p className="pg-lead">Tudo bem. Você pode voltar ao início ou fazer uma pausa rápida.</p>
        <div className="dz-controls" style={{ justifyContent: 'flex-start', marginTop: 16 }}>
          <Button variant="primary" href="/">Ir para o início</Button>
          <Button variant="secondary" href="/pausar-agora">Pausar agora</Button>
        </div>
      </div>
    </div>
  );
}
