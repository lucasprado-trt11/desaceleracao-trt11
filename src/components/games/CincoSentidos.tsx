'use client';

import { useState } from 'react';
import { Completion } from '@/components/practices/Completion';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/primitives';

export const SENSES = [
  { n: 5, verb: 'ver', prompt: 'Perceba 5 coisas que você pode ver.', alt: 'Se a visão não estiver disponível, perceba 5 formas ou volumes com as mãos, ou 5 sons.' },
  { n: 4, verb: 'tocar', prompt: 'Perceba 4 coisas que você pode tocar.', alt: 'A roupa, a cadeira, a mesa, o chão sob os pés. Escolha o que estiver ao alcance.' },
  { n: 3, verb: 'ouvir', prompt: 'Perceba 3 sons que você consegue ouvir.', alt: 'Perto ou longe. Se preferir, perceba 3 sensações do corpo, como a respiração.' },
  { n: 2, verb: 'cheirar', prompt: 'Perceba 2 cheiros, ou lembre-se de 2 de que você gosta.', alt: 'Se não houver cheiros agora, uma lembrança agradável serve.' },
  { n: 1, verb: 'saborear', prompt: 'Note 1 coisa que você pode saborear, ou pela qual pode agradecer agora.', alt: 'Pode ser o gosto na boca ou algo simples do dia pelo qual você sente gratidão.' },
];

/** Tudo acontece na memória da página: nada é preenchido, salvo ou enviado. */
export function CincoSentidos() {
  const [i, setI] = useState(-1);
  const [marks, setMarks] = useState<number[]>([]);
  const end = i >= SENSES.length;

  if (i < 0) {
    return (
      <div className="gm" style={{ justifyItems: 'start' }}>
        <p className="pg-lead" style={{ color: 'var(--ink)' }}>
          Um cartão por vez, sem responder nada. Você pode pular qualquer etapa, e nada do que perceber é guardado.
        </p>
        <Button variant="primary" icon="play" onClick={() => setI(0)}>
          Começar
        </Button>
      </div>
    );
  }

  if (end) {
    return (
      <div className="gm">
        <Completion message="Você voltou ao presente. Retome quando estiver pronto(a).">
          <Button variant="river" icon="rotate-ccw" onClick={() => { setI(0); setMarks([]); }}>
            De novo
          </Button>
          <Button variant="secondary" href="/jogar-e-focar">
            Outros jogos
          </Button>
        </Completion>
      </div>
    );
  }

  const s = SENSES[i];
  const count = marks[i] ?? 0;
  const setCount = (c: number) => setMarks((m) => { const n = [...m]; n[i] = c; return n; });

  return (
    <div className="gm">
      <p className="dz-overline dz-muted" aria-live="polite">{`Etapa ${i + 1} de ${SENSES.length}`}</p>
      <div className="fs-card" aria-live="polite">
        <span className="fs-num" aria-hidden="true">{s.n}</span>
        <h2 className="pg-h3">{s.prompt}</h2>
        <div className="fs-dots" role="group" aria-label={`Marque, se quiser, cada coisa que percebeu (${count} de ${s.n})`}>
          {Array.from({ length: s.n }, (_, k) => (
            <button key={k} type="button" className="fs-dot" aria-pressed={k < count} aria-label={`Percebi ${k + 1}`} onClick={() => setCount(k + 1 === count ? k : k + 1)}>
              {k < count ? <Icon name="check" size={20} /> : k + 1}
            </button>
          ))}
        </div>
        <p className="fs-alt">{s.alt}</p>
      </div>
      <div className="dz-controls">
        <Button variant="quiet" icon="arrow-left" disabled={i === 0} onClick={() => setI(i - 1)}>
          Voltar
        </Button>
        <Button variant="quiet" onClick={() => setI(i + 1)}>
          Pular
        </Button>
        <Button variant="primary" iconEnd="arrow-right" onClick={() => setI(i + 1)}>
          {i === SENSES.length - 1 ? 'Concluir' : 'Próximo'}
        </Button>
      </div>
    </div>
  );
}
