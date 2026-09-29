import type { Metadata } from 'next';
import { GameShell } from '@/components/games/GameShell';
import { RioDoFolego } from '@/components/games/RioDoFolego';

export const metadata: Metadata = { title: 'Rio do Fôlego' };

export default function Page() {
  return (
    <GameShell title="Rio do Fôlego" lead="Acompanhe o nível da água: sobe enquanto você inspira, desce enquanto você expira.">
      <RioDoFolego />
    </GameShell>
  );
}
