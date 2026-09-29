import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BookingFlow } from '@/components/booking/BookingFlow';
import { MyBookings } from '@/components/booking/MyBookings';
import { bookingService } from '@/lib/adapters';
import { bookingToIcs } from '@/lib/ics';

describe('bookingService (adaptador local)', () => {
  it('cria, cancela e remove reservas simuladas', () => {
    const b = bookingService.create({ slotId: 's1', modality: 'Descanso breve', location: 'Local demo', date: '2026-10-08', startTime: '10:30', endTime: '10:45' });
    expect(b.isDemo).toBe(true);
    expect(b.status).toBe('confirmed');
    expect(bookingService.list()).toHaveLength(1);
    bookingService.cancel(b.id);
    expect(bookingService.list()[0].status).toBe('cancelled');
    bookingService.remove(b.id);
    expect(bookingService.list()).toHaveLength(0);
  });

  it('gera .ics em horário local', () => {
    const b = bookingService.create({ slotId: 's', modality: 'Meditação individual', location: 'L', date: '2026-10-08', startTime: '09:30', endTime: '09:45' });
    const ics = bookingToIcs(b);
    expect(ics).toContain('DTSTART:20261008T093000');
    expect(ics).toContain('DTEND:20261008T094500');
  });
});

describe('Minhas reservas', () => {
  it('mostra o estado vazio acolhedor', () => {
    render(<MyBookings />);
    expect(screen.getByText(/Você não tem reservas futuras/)).toBeInTheDocument();
  });

  it('cancela com confirmação e mantém o histórico', async () => {
    const user = userEvent.setup();
    bookingService.create({ slotId: 's1', modality: 'Descanso breve', location: 'Local demo', date: '2026-10-08', startTime: '10:30', endTime: '10:45' });
    render(<MyBookings />);
    await user.click(screen.getByRole('button', { name: /Cancelar reserva/ }));
    await user.click(screen.getByRole('button', { name: 'Confirmar cancelamento' }));
    expect(screen.getByText('Cancelada')).toBeInTheDocument();
  });
});

describe('fluxo de agendamento', () => {
  it('percorre as quatro etapas e confirma uma reserva demonstrativa', async () => {
    const user = userEvent.setup();
    render(<BookingFlow />);
    expect(screen.getByText(/simulados até a definição institucional/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Continuar/ })); // local -> data
    // sem horário escolhido, não avança
    await user.click(screen.getByRole('button', { name: /Continuar/ }));
    expect(screen.getByText(/Escolha um horário livre/)).toBeInTheDocument();

    const livres = screen.getAllByRole('button').filter((b) => /Livre$/.test(b.textContent ?? '') && !(b as HTMLButtonElement).disabled);
    expect(livres.length).toBeGreaterThan(0);
    await user.click(livres[0]);
    await user.click(screen.getByRole('button', { name: /Continuar/ })); // -> modalidade
    await user.click(screen.getByRole('radio', { name: /Meditação individual/ }));
    await user.click(screen.getByRole('button', { name: /Continuar/ })); // -> regras

    const confirmar = screen.getByRole('button', { name: /Confirmar reserva/ });
    expect(confirmar).toBeDisabled();
    await user.click(screen.getByRole('checkbox', { name: /Li e concordo/ }));
    await user.click(confirmar);

    expect(screen.getByText('Reserva confirmada.')).toBeInTheDocument();
    expect(bookingService.list()).toHaveLength(1);
    expect(bookingService.list()[0].modality).toBe('Meditação individual');
  });
});
