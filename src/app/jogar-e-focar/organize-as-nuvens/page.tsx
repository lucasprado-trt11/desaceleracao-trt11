import type { Metadata } from 'next';
import { GameShell } from '@/components/games/GameShell';
import { OrganizeNuvens } from '@/components/games/OrganizeNuvens';

export const metadata: Metadata = { title: 'Organize as Nuvens' };

export default function Page() {
  return (
    <GameShell title="Organize as Nuvens" lead="Pensamentos são como nuvens: você escolhe o que fazer com cada uma.">
      <OrganizeNuvens />
    </GameShell>
  );
}
