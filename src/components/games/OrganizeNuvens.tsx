'use client';

import { useState } from 'react';
import { SortBoard, type SortItem } from '@/components/brain-dump/SortBoard';
import { Button } from '@/components/ui/primitives';

const START: SortItem[] = [
  'Responder a uma mensagem',
  'Preparar a reunião',
  'Beber água',
  'Resolver tudo hoje',
  'Prazo da semana',
  'Perguntar a alguém',
  'Fazer uma pausa',
  'Lembrar de uma pendência',
].map((text, i) => ({ id: `n${i}`, text, category: 'unclassified' as const }));

export function OrganizeNuvens() {
  const [items, setItems] = useState<SortItem[]>(START);
  const allDone = items.every((i) => i.category && i.category !== 'unclassified');
  return (
    <div className="gm">
      <p className="pg-sub" style={{ marginTop: 0 }}>
        Não há resposta certa. Mova cada cartão para onde faz sentido agora: arrastando, pelos botões ou com as teclas 1 a 4.
      </p>
      <SortBoard items={items} onChange={setItems} />
      <div aria-live="polite">
        {allDone ? (
          <div className="dz-done" style={{ alignItems: 'flex-start', textAlign: 'left', padding: 0 }}>
            <p className="dz-quote">Organizar não é dar conta de tudo. É decidir o próximo passo.</p>
            <div className="dz-controls">
              <Button variant="river" icon="rotate-ccw" onClick={() => setItems(START)}>
                De novo
              </Button>
              <Button variant="secondary" href="/descarregar-a-mente">
                Descarregar a mente
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
