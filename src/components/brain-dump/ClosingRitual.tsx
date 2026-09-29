'use client';

import { useState } from 'react';
import { PauseTimer } from '@/components/practices/PauseTimer';
import { Icon } from '@/components/ui/Icon';
import { Field } from '@/components/ui/forms';
import { Button } from '@/components/ui/primitives';
import type { SortItem } from './SortBoard';

const STEPS = ['Pendências', 'Prioridades', 'Comunicar', 'Fechamento', 'Pausa'];

/** Ritual de encerramento. Nada do que é escrito aqui é salvo. */
export function ClosingRitual({ items }: { items: SortItem[] }) {
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [phrase, setPhrase] = useState('');
  const [done, setDone] = useState(false);
  const pending = items.filter((i) => i.category !== 'release');

  const toggle = (id: string) =>
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? p : [...p, id]));

  return (
    <section className="rit" aria-labelledby="rit-t">
      <div>
        <p className="pg-over" style={{ color: 'var(--terra-ink)' }}>
          Ritual de encerramento
        </p>
        <h2 id="rit-t" className="pg-h2">
          Encerrar também é cuidar.
        </h2>
        <p className="pg-sub">Cinco passos curtos para largar o dia. Você pode pular qualquer um e nada disso é salvo.</p>
      </div>

      {done ? (
        <div className="dz-done" aria-live="polite" style={{ padding: 0, alignItems: 'flex-start', textAlign: 'left' }}>
          <span className="dz-done-mark" aria-hidden="true">
            <Icon name="check" size={28} />
          </span>
          <p className="dz-quote">Você registrou o que precisava. Nem tudo precisa continuar ocupando sua mente agora.</p>
          {phrase ? <p className="pg-lead">“{phrase}”</p> : null}
          <Button variant="secondary" icon="rotate-ccw" onClick={() => { setDone(false); setStep(0); }}>
            Refazer o ritual
          </Button>
        </div>
      ) : (
        <>
          <ol className="rit-steps" aria-label="Etapas do ritual">
            {STEPS.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined}>
                {i < step ? <Icon name="check" size={14} /> : null}
                {i + 1} · {s}
              </li>
            ))}
          </ol>

          <div aria-live="polite">
            {step === 0 && (
              <div className="pg-stack">
                <h3 className="pg-h3">1. Registrar pendências</h3>
                {pending.length ? (
                  <ul className="dz-tags" aria-label="Pendências registradas">
                    {pending.map((i) => (
                      <li key={i.id} className="dz-tag">{i.text}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="pg-sub">Você ainda não organizou cartões. Tudo bem: siga para o próximo passo.</p>
                )}
              </div>
            )}
            {step === 1 && (
              <fieldset className="pg-stack" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend className="pg-h3">2. Escolher até três prioridades</legend>
                {pending.length ? (
                  <ul className="rit-pick">
                    {pending.map((i) => (
                      <li key={i.id}>
                        <label className="dz-check">
                          <input type="checkbox" checked={picked.includes(i.id)} disabled={!picked.includes(i.id) && picked.length >= 3} onChange={() => toggle(i.id)} />
                          <span>{i.text}</span>
                        </label>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="pg-sub">Não há pendências para priorizar.</p>
                )}
                <p className="dz-hint">{picked.length} de 3 escolhidas.</p>
              </fieldset>
            )}
            {step === 2 && (
              <div className="pg-stack">
                <h3 className="pg-h3">3. O que precisa ser comunicado?</h3>
                <Field label="A quem, sobre o quê e quando" multiline value={notes} onChange={(e) => setNotes(e.target.value)} className="rit-area" hint="Opcional. Fica só nesta tela." />
              </div>
            )}
            {step === 3 && (
              <div className="pg-stack">
                <h3 className="pg-h3">4. Uma frase de fechamento</h3>
                <Field label="Sua frase" value={phrase} onChange={(e) => setPhrase(e.target.value)} placeholder="Ex.: Por hoje, é suficiente." optional />
              </div>
            )}
            {step === 4 && (
              <div className="pg-stack">
                <h3 className="pg-h3">5. Uma pausa de um minuto</h3>
                <PauseTimer seconds={60} />
              </div>
            )}
          </div>

          <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
            {step > 0 ? (
              <Button variant="quiet" icon="arrow-left" onClick={() => setStep(step - 1)}>
                Voltar
              </Button>
            ) : null}
            {step < STEPS.length - 1 ? (
              <Button variant="primary" iconEnd="arrow-right" onClick={() => setStep(step + 1)}>
                Próximo
              </Button>
            ) : (
              <Button variant="primary" icon="check" onClick={() => setDone(true)}>
                Concluir
              </Button>
            )}
            {step < STEPS.length - 1 ? (
              <Button variant="quiet" onClick={() => setDone(true)}>
                Pular e concluir
              </Button>
            ) : null}
          </div>
        </>
      )}
    </section>
  );
}
