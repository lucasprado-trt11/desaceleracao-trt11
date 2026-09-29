import type { Metadata } from 'next';
import { MyBookings } from '@/components/booking/MyBookings';
import { PageHead } from '@/components/layout/PageChrome';

export const metadata: Metadata = { title: 'Minhas reservas' };

export default function MinhasReservas() {
  return (
    <div className="pg-wrap pg-page">
      <PageHead over="Sala de Bem-Estar" overColor="var(--primary)" title="Minhas reservas" lead="Consulte, cancele ou adicione ao seu calendário." />
      <MyBookings />
    </div>
  );
}
