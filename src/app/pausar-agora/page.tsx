import type { Metadata } from 'next';
import { Button } from '@/components/ui/primitives';
import { PageHead } from '@/components/layout/PageChrome';
import { PracticeCatalog } from '@/components/practices/PracticeCatalog';

export const metadata: Metadata = { title: 'Pausar agora' };

export default function PausarAgora() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Pausar agora" title="Encontre uma pausa que caiba no seu momento" lead="Filtre por tempo, por como você está e por onde está. Todas as práticas funcionam sem áudio e em silêncio." />
      <PracticeCatalog />
      <section className="pg-band" style={{ background: 'var(--terra-soft)' }} aria-labelledby="energ-t">
        <p className="pg-over" style={{ color: 'var(--terra-ink)' }}>Pausas energizantes</p>
        <h2 id="energ-t" className="pg-h2">Prefere se mexer, brincar ou se conectar?</h2>
        <p className="pg-lead" style={{ color: 'var(--ink)', margin: '12px 0 20px' }}>Ideias de atividades leves para o trabalho, sozinho(a) ou em grupo.</p>
        <Button variant="primary" icon="sparkle" href="/pausas-energizantes">Ver pausas energizantes</Button>
      </section>
    </div>
  );
}
