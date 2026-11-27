import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { PhoneDemo } from '@/components/home/PhoneDemo';

describe('celular do capítulo 02', () => {
  it('Pausar alterna com Retomar e muda o estado da pausa', async () => {
    const user = userEvent.setup();
    render(<PhoneDemo />);
    const pause = screen.getByRole('button', { name: 'Pausar' });
    expect(pause).toHaveAttribute('aria-pressed', 'false');
    await user.click(pause);
    expect(screen.getByRole('button', { name: 'Retomar' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Pausado')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Retomar' }));
    expect(screen.getByRole('button', { name: 'Pausar' })).toBeInTheDocument();
  });

  it('Encerrar mostra a mensagem final e permite recomeçar ou abrir a prática completa', async () => {
    const user = userEvent.setup();
    render(<PhoneDemo />);
    await user.click(screen.getByRole('button', { name: 'Encerrar' }));
    expect(screen.getByRole('status')).toHaveTextContent('Você fez uma pausa. Retome quando estiver pronto(a).');
    expect(screen.getByRole('link', { name: 'Ver prática' })).toHaveAttribute('href', '/pausar-agora/respiracao-4-6');
    await user.click(screen.getByRole('button', { name: 'Recomeçar' }));
    expect(screen.getByRole('button', { name: 'Pausar' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Encerrar' })).toBeInTheDocument();
  });
});
