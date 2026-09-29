'use client';

import { useState } from 'react';
import type { ContentBlock, QuizQuestion } from '@/data/types';
import { Icon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/primitives';

export function Blocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="pg-prose">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return <h2 key={i}>{b.text}</h2>;
          case 'ul':
            return <ul key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>;
          case 'ol':
            return <ol key={i}>{b.items.map((t) => <li key={t}>{t}</li>)}</ol>;
          case 'quote':
            return <blockquote key={i}>{b.text}</blockquote>;
          default:
            return <p key={i}>{b.text}</p>;
        }
      })}
    </div>
  );
}

/** Checklist sem armazenamento: some ao sair da página. */
export function Checklist({ items }: { items: string[] }) {
  const [done, setDone] = useState<string[]>([]);
  return (
    <section className="ct-transcript" aria-label="Checklist">
      <ul className="ct-checklist">
        {items.map((t) => (
          <li key={t}>
            <label className="dz-check">
              <input type="checkbox" checked={done.includes(t)} onChange={() => setDone(done.includes(t) ? done.filter((x) => x !== t) : [...done, t])} />
              <span>{t}</span>
            </label>
          </li>
        ))}
      </ul>
      <p className="dz-hint" role="status" aria-live="polite">
        {done.length === items.length ? 'Tudo certo por hoje. Você pode descansar.' : `${done.length} de ${items.length} passos. Faça o que for possível, no seu ritmo.`}
      </p>
    </section>
  );
}

/** Quiz sem pontuação: cada resposta traz apenas um esclarecimento. */
export function Quiz({ questions }: { questions: QuizQuestion[] }) {
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  return (
    <div className="ct-quiz">
      {questions.map((q, i) => {
        const a = answers[i];
        const answered = a !== undefined;
        return (
          <fieldset key={i} className="ct-q" style={{ margin: 0 }}>
            <legend className="dz-label">{`${i + 1}. ${q.statement}`}</legend>
            <div className="dz-controls" style={{ justifyContent: 'flex-start' }}>
              <Button variant={answered && a === true ? 'primary' : 'secondary'} size="sm" aria-pressed={answered && a === true} onClick={() => setAnswers({ ...answers, [i]: true })}>
                Verdadeiro
              </Button>
              <Button variant={answered && a === false ? 'primary' : 'secondary'} size="sm" aria-pressed={answered && a === false} onClick={() => setAnswers({ ...answers, [i]: false })}>
                Falso
              </Button>
            </div>
            <p className="dz-card-text" aria-live="polite">
              {answered ? (
                <>
                  <Icon name="info" size={16} /> {a === q.answer ? 'Isso mesmo. ' : 'Vale esclarecer: '}
                  {q.feedback}
                </>
              ) : null}
            </p>
          </fieldset>
        );
      })}
    </div>
  );
}

export function ShareButton({ title }: { title: string }) {
  const [msg, setMsg] = useState('');
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMsg('Link copiado.');
    } catch {
      setMsg('Não foi possível compartilhar. Copie o endereço na barra do navegador.');
    }
  };
  return (
    <>
      <Button variant="secondary" size="sm" icon="share-2" onClick={share}>
        Compartilhar
      </Button>
      <span role="status" aria-live="polite" className="dz-caption dz-muted">{msg}</span>
    </>
  );
}
