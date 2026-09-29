'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Field, FilterChips } from '@/components/ui/forms';
import { Button, Notice } from '@/components/ui/primitives';
import { fmtClock } from '@/components/practices/BreathingGuide';
import { GUIDED_QUESTIONS, WRITE_MODES, textToItems, type StoredDump, type WriteMode } from '@/lib/braindump';
import { KEYS, readStored, writeStored } from '@/lib/storage';
import { ClosingRitual } from './ClosingRitual';
import { PrivacyChoice, type PrivacyMode } from './PrivacyChoice';
import { SortBoard, type SortItem } from './SortBoard';

/**
 * Descarregar a mente. Privacidade por padrão: nada é salvo, enviado, analisado ou registrado.
 * O texto só é guardado (localStorage) se a pessoa escolher "Salvar neste dispositivo".
 */
export function BrainDump() {
  const [text, setText] = useState('');
  const [items, setItems] = useState<SortItem[]>([]);
  const [privacy, setPrivacy] = useState<PrivacyMode>('none');
  const [mode, setMode] = useState<WriteMode>('Livre');
  const [left, setLeft] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const area = useRef<HTMLTextAreaElement>(null);
  const boardRef = useRef<HTMLElement>(null);

  // Restaura somente uma cópia que a própria pessoa escolheu guardar neste dispositivo.
  useEffect(() => {
    const saved = readStored<StoredDump | null>(KEYS.brainDump, null);
    /* eslint-disable react-hooks/set-state-in-effect -- carga única, após a hidratação, de dados que a pessoa escolheu guardar */
    if (saved) {
      setText(saved.text ?? '');
      setItems(saved.items ?? []);
      setPrivacy('device');
      setStatus('Recuperamos o texto que você guardou neste dispositivo.');
    }
    setHydrated(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Persistência apenas com consentimento explícito.
  useEffect(() => {
    if (!hydrated || privacy !== 'device') return;
    if (!text && items.length === 0) writeStored(KEYS.brainDump, null);
    else writeStored<StoredDump>(KEYS.brainDump, { text, items });
  }, [hydrated, privacy, text, items]);

  const changePrivacy = (v: PrivacyMode) => {
    setPrivacy(v);
    if (v === 'none') {
      writeStored(KEYS.brainDump, null);
      setStatus('Nada será guardado. A cópia deste dispositivo, se havia, foi apagada.');
    } else if (v === 'device') {
      setStatus('O texto será guardado apenas neste navegador. Você pode apagar quando quiser.');
    }
  };

  const clearAll = () => {
    setText('');
    setItems([]);
    setLeft(null);
    setRunning(false);
    writeStored(KEYS.brainDump, null);
    setStatus('Tudo foi apagado deste dispositivo.');
    area.current?.focus();
  };

  // Temporizador sereno: não bloqueia o texto nem usa alerta.
  useEffect(() => {
    if (!running || left == null || left <= 0) return;
    const t = setTimeout(() => {
      setLeft(left - 1);
      if (left - 1 <= 0) {
        setRunning(false);
        setStatus('O tempo acabou. Você pode continuar escrevendo ou organizar o que escreveu.');
      }
    }, 1000);
    return () => clearTimeout(t);
  }, [running, left]);

  const chooseMode = (m: WriteMode | null) => {
    const next = m ?? 'Livre';
    setMode(next);
    setRunning(false);
    setLeft(next === '2 minutos' ? 120 : next === '5 minutos' ? 300 : null);
    setStatus('');
  };

  const addQuestion = useCallback((q: string) => {
    setText((t) => `${t}${t && !t.endsWith('\n') ? '\n\n' : ''}${q}\n`);
    requestAnimationFrame(() => {
      const el = area.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    });
  }, []);

  const organize = () => {
    const next = textToItems(text, items);
    setItems(next);
    setStatus(next.length ? `${next.length} cartões prontos para organizar.` : 'Escreva algo primeiro, ou continue sem organizar.');
    requestAnimationFrame(() => boardRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }));
  };

  const timed = mode === '2 minutos' || mode === '5 minutos';

  return (
    <div className="bd">
      <div className="bd-top">
        <div className="bd-write">
          <FilterChips label="Modo de escrita" options={WRITE_MODES} value={mode} onChange={(v) => chooseMode(v as WriteMode | null)} />
          {timed && left != null ? (
            <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
              <span className="bd-clock" role="timer" aria-label="Tempo restante" aria-live="off">
                <Icon name="hourglass" size={18} /> {fmtClock(left)}
              </span>
              <Button variant={running ? 'secondary' : 'river'} size="sm" icon={running ? 'pause' : 'play'} onClick={() => setRunning(!running)}>
                {running ? 'Pausar' : left < (mode === '2 minutos' ? 120 : 300) ? 'Retomar' : 'Começar a contar'}
              </Button>
            </div>
          ) : null}
          <Field
            ref={area}
            multiline
            label="Seu texto"
            hint="Uma ideia por linha ajuda na hora de organizar. Não precisa estar certo."
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escreva aqui, sem organizar e sem se cobrar…"
            spellCheck
          />
          <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
            <Button variant="primary" iconEnd="arrow-right" onClick={organize}>
              Organizar o que escrevi
            </Button>
            <Button variant="quiet" icon="trash-2" onClick={clearAll}>
              Apagar tudo
            </Button>
          </div>
          <p role="status" aria-live="polite" className="dz-hint">
            {status}
          </p>
        </div>

        <aside className="bd-side" aria-label="Apoio e privacidade">
          <div>
            <h2 className="dz-card-title" style={{ marginBottom: 8 }}>
              Se ajudar, comece por aqui
            </h2>
            {mode === 'Perguntas guiadas' ? <p className="dz-hint">Toque em uma pergunta para colocá-la no texto.</p> : null}
            <ul className="bd-q">
              {(mode === 'Perguntas guiadas' ? GUIDED_QUESTIONS : GUIDED_QUESTIONS.filter((_, i) => [0, 2, 4, 5, 7].includes(i))).map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => addQuestion(q)}>
                    <Icon name="circle-help" size={18} />
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <PrivacyChoice value={privacy} onChange={changePrivacy} />
        </aside>
      </div>

      <Notice tone="privacy" title="Este texto é seu">
        Ele não é enviado a nenhum serviço, não passa por inteligência artificial, não é analisado nem usado em métricas ou avaliações. Sem o seu consentimento, some ao sair desta página.
      </Notice>

      <section ref={boardRef} aria-labelledby="org-t" tabIndex={-1}>
        <h2 id="org-t" className="pg-h2" style={{ marginBottom: 8 }}>
          Organizar, sem pressa
        </h2>
        <p className="pg-sub" style={{ marginBottom: 24 }}>
          Arraste os cartões ou use os botões de cada um. Com o teclado, foque um cartão e aperte 1, 2, 3 ou 4. Nem tudo precisa ir para algum lugar.
        </p>
        {items.length ? (
          <SortBoard items={items} onChange={setItems} />
        ) : (
          <div className="dz-empty">
            <span className="dz-empty-icon" aria-hidden="true">
              <Icon name="brain" size={28} />
            </span>
            <p className="dz-empty-text">Seus cartões aparecem aqui depois que você toca em “Organizar o que escrevi”.</p>
          </div>
        )}
      </section>

      <ClosingRitual items={items} />
    </div>
  );
}
