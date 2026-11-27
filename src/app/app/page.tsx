import type { Metadata } from 'next';
import { AppWelcome } from '@/components/app/AppWelcome';
import { HomeView } from '@/components/home/HomeView';

export const metadata: Metadata = { title: 'App' };

/** Início do app instalado: o mesmo início do portal, com a folha de boas-vindas na primeira abertura. */
export default function AppHome() {
  return (
    <>
      <AppWelcome />
      <HomeView />
    </>
  );
}
