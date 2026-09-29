import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

export function Completion({ message = 'Você fez uma pausa. Retome quando estiver pronto(a).', children }: { message?: string; children?: ReactNode }) {
  return (
    <section className="dz-done" aria-live="polite">
      <span className="dz-done-mark" aria-hidden="true">
        <Icon name="check" size={28} />
      </span>
      <p className="dz-quote">{message}</p>
      {children ? <div className="dz-controls">{children}</div> : null}
    </section>
  );
}
