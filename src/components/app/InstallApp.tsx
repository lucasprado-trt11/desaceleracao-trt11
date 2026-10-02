'use client';

import { useEffect, useState } from 'react';
import { Button, Notice } from '@/components/ui/primitives';

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

/** Instalação como app (PWA). Usa o prompt do navegador quando existe; senão, explica o passo manual. */
export function InstallApp() {
  const [ev, setEv] = useState<InstallEvent | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setEv(e as InstallEvent);
    };
    const onInstalled = () => setDone(true);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (done) return <Notice tone="success" title="App instalado">Procure o ícone Desacelera(AÇÃO) na tela inicial.</Notice>;

  return (
    <Notice tone="info" title="Instalar na tela inicial">
      {ev ? (
        <div style={{ marginTop: 8 }}>
          <Button variant="primary" icon="download" onClick={async () => { await ev.prompt(); setEv(null); }}>
            Instalar o app
          </Button>
        </div>
      ) : (
        <>Abra o menu do navegador e escolha “Adicionar à tela inicial” (Android/Chrome) ou “Compartilhar → Adicionar à Tela de Início” (iPhone/Safari).</>
      )}
    </Notice>
  );
}
