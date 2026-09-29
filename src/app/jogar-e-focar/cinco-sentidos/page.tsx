import type { Metadata } from 'next';
import { CincoSentidos } from '@/components/games/CincoSentidos';
import { GameShell } from '@/components/games/GameShell';

export const metadata: Metadata = { title: 'Cinco Sentidos' };

export default function Page() {
  return (
    <GameShell title="Cinco Sentidos" lead="Volte ao presente pelos sentidos, um cartão por vez.">
      <CincoSentidos />
    </GameShell>
  );
}
