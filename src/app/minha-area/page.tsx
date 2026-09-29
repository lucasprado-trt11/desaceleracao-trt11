import type { Metadata } from 'next';
import { UserDashboard } from '@/components/account/UserDashboard';

export const metadata: Metadata = { title: 'Minha área' };

export default function MinhaArea() {
  return <UserDashboard />;
}
