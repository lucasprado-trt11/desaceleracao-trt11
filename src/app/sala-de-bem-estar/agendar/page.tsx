import type { Metadata } from 'next';
import { BookingFlow } from '@/components/booking/BookingFlow';
import { PageHead } from '@/components/layout/PageChrome';

export const metadata: Metadata = { title: 'Agendar Sala de Bem-Estar' };

export default function Agendar() {
  return (
    <div className="pg-wrap">
      <PageHead over="Sala de Bem-Estar" overColor="var(--primary)" title="Reserve um tempo e um espaço para você." />
      <div style={{ height: 'var(--space-10)' }} />
      <BookingFlow />
    </div>
  );
}
