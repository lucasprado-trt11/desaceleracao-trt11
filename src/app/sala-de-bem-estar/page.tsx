import type { Metadata } from 'next';
import { PageHead } from '@/components/layout/PageChrome';
import { Button, DemoNotice, Notice, Tag } from '@/components/ui/primitives';
import { MODALITIES, OCCUPANCY_DEMO, ROOM_HEALTH_NOTICE, ROOM_RULES } from '@/data/booking';

export const metadata: Metadata = { title: 'Sala de Bem-Estar' };

export default function Sala() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Sala de Bem-Estar" overColor="var(--primary)" title="Reserve um tempo e um espaço para você." lead="Pausa silenciosa, meditação, descanso breve ou alongamento leve, em horários reservados.">
        <div className="dz-controls" style={{ justifyContent: 'flex-start', marginTop: 'var(--space-4)' }}>
          <Button variant="primary" size="lg" icon="calendar-days" href="/sala-de-bem-estar/agendar">Agendar sala</Button>
          <Button variant="secondary" size="lg" href="/sala-de-bem-estar/minhas-reservas">Minhas reservas</Button>
        </div>
      </PageHead>
      <Notice tone="health">{ROOM_HEALTH_NOTICE}</Notice>
      <DemoNotice>Localização, capacidade, horários, modalidades e regras oficiais dependem de definição institucional. O que você vê aqui é uma simulação para prototipação.</DemoNotice>

      <div className="pg-grid2">
        <section className="pg-band" style={{ background: 'var(--primary-light)' }} aria-labelledby="mod-t">
          <h2 id="mod-t" className="pg-h3" style={{ marginBottom: 16 }}>Modalidades de uso</h2>
          <ul className="dz-tags" aria-label="Modalidades">
            {MODALITIES.map((m) => <li key={m}><Tag tone="primary">{m}</Tag></li>)}
          </ul>
        </section>
        <section className="pg-band" style={{ background: 'var(--cream)', border: '1px solid var(--line)' }} id="regras" aria-labelledby="reg-t">
          <h2 id="reg-t" className="pg-h3" style={{ marginBottom: 16 }}>Regras de uso</h2>
          <ul className="rm-rules">{ROOM_RULES.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>
      </div>

      <section aria-labelledby="occ-t">
        <h2 id="occ-t" className="pg-h2" style={{ marginBottom: 8 }}>Ocupação (demonstrativa)</h2>
        <p className="pg-sub" style={{ marginBottom: 24 }}>Painel básico com dados fictícios: mostra apenas a ideia de como a coordenação poderá acompanhar o uso do espaço, sem identificar pessoas.</p>
        <table className="dz-sr"><caption>Ocupação demonstrativa por dia da semana</caption><tbody>{OCCUPANCY_DEMO.map((o) => <tr key={o.day}><th scope="row">{o.day}</th><td>{o.percent}%</td></tr>)}</tbody></table>
        <ul className="occ" aria-hidden="true">
          {OCCUPANCY_DEMO.map((o) => (
            <li key={o.day}><span>{o.day}</span><span className="occ-bar"><span style={{ width: `${o.percent}%` }} /></span><span>{o.percent}%</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
