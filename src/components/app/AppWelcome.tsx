'use client';

import { useEffect, useRef } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/primitives';
import { KEYS, useStored } from '@/lib/storage';

/**
 * Folha de boas-vindas do primeiro uso. Diferente de apps que pedem coleta de dados:
 * aqui o portal NÃO coleta nada, e a folha só explica isso. Aparece uma vez.
 */
export function AppWelcome() {
  const [seen, setSeen] = useStored<boolean>(KEYS.welcome, false);
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!seen && !d.open) d.showModal();
    if (seen && d.open) d.close();
  }, [seen]);

  return (
    <dialog ref={ref} className="app-sheet" aria-labelledby="welcome-t" onCancel={(e) => e.preventDefault()}>
      <div className="app-sheet-body">
        <span className="app-sheet-icon" aria-hidden="true">
          <Icon name="shield-check" size={28} />
        </span>
        <h2 id="welcome-t" className="pg-h3">
          Bem-vindo(a) ao Desacelera(AÇÃO)
        </h2>
        <p className="dz-card-text">Um espaço do TRT11 para pausar, organizar a mente e encontrar lugares para desacelerar. Seu tempo também importa.</p>
        <ul className="app-sheet-list">
          <li>
            <Icon name="check" size={18} /> Sem login e sem coleta de dados.
          </li>
          <li>
            <Icon name="check" size={18} /> O que você escreve em “Mente” não sai do seu celular.
          </li>
          <li>
            <Icon name="check" size={18} /> Sons desligados até você apertar o play.
          </li>
          <li>
            <Icon name="check" size={18} /> Você pode ajustar texto, contraste e animações a qualquer momento.
          </li>
        </ul>
        <Button variant="primary" size="lg" full icon="check" onClick={() => setSeen(true)}>
          Começar
        </Button>
        <p className="dz-hint" style={{ textAlign: 'center' }}>
          Você pode mudar isso em Mais → Privacidade.
        </p>
      </div>
    </dialog>
  );
}
