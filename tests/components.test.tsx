import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { TimeSlotPicker } from '@/components/booking/TimeSlotPicker';
import { PrivacyChoice } from '@/components/brain-dump/PrivacyChoice';
import { BreathingGuide } from '@/components/practices/BreathingGuide';
import { Completion } from '@/components/practices/Completion';
import { PauseTimer } from '@/components/practices/PauseTimer';
import { PracticePlayer } from '@/components/practices/PracticePlayer';
import { FilterChips, Field } from '@/components/ui/forms';
import { Button, DemoNotice, EmptyState, Notice, Tag } from '@/components/ui/primitives';
import { getPractice } from '@/data/practices';

async function a11y(container: HTMLElement) {
  // color-contrast não é calculável no jsdom; contraste é verificado pelos tokens (docs/ACESSIBILIDADE.md).
  const r = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  return r.violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`);
}

describe('acessibilidade dos componentes básicos (axe)', () => {
  it('botões, tags, avisos e estado vazio', async () => {
    const { container } = render(
      <main>
        <h1>Teste</h1>
        <Button variant="primary" icon="play">Começar</Button>
        <Button href="/pausar-agora">Ir</Button>
        <Tag tone="river" icon="clock">2 min</Tag>
        <Notice tone="health">Aviso de saúde</Notice>
        <Notice tone="privacy" title="Privado">Texto</Notice>
        <DemoNotice />
        <EmptyState icon="bookmark" title="Vazio">Nada ainda.</EmptyState>
      </main>,
    );
    expect(await a11y(container)).toEqual([]);
  });

  it('campos, chips, escolha de privacidade e horários', async () => {
    const { container } = render(
      <main>
        <h1>Formulário</h1>
        <Field label="Nome" hint="Como quer ser chamado(a)" />
        <Field label="Mensagem" multiline error="Escreva mais um pouco." />
        <FilterChips label="Duração" options={['1 min', '3 min']} value="1 min" />
        <PrivacyChoice value="none" onChange={() => {}} />
        <TimeSlotPicker slots={[{ time: '09:00', available: true }, { time: '09:30', available: false }]} />
      </main>,
    );
    expect(await a11y(container)).toEqual([]);
  });

  it('conclusão, temporizador e guia de respiração', async () => {
    const { container } = render(
      <main>
        <h1>Prática</h1>
        <Completion />
        <PauseTimer seconds={30} />
        <BreathingGuide totalSeconds={20} />
      </main>,
    );
    expect(await a11y(container)).toEqual([]);
  });
});

describe('FilterChips', () => {
  it('alterna seleção única e múltipla, com ícone e estado pressionado', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<FilterChips label="Tempo" options={['1 min', '3 min']} />);
    const one = screen.getByRole('button', { name: '1 min' });
    await user.click(one);
    expect(one).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: '3 min' }));
    expect(one).toHaveAttribute('aria-pressed', 'false');
    rerender(<FilterChips label="Contexto" multiple options={['A', 'B']} />);
    await user.click(screen.getByRole('button', { name: 'A' }));
    await user.click(screen.getByRole('button', { name: 'B' }));
    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'B' })).toHaveAttribute('aria-pressed', 'true');
  });
});

/** Avança o relógio segundo a segundo, deixando o React reagendar o próximo tique. */
const tick = (seconds: number) => {
  for (let i = 0; i < seconds; i++) act(() => void vi.advanceTimersByTime(1000));
};

describe('temporizadores (relógio simulado)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('PauseTimer conta, pausa, reinicia e avisa ao concluir', () => {
    const onDone = vi.fn();
    render(<PauseTimer seconds={3} onDone={onDone} />);
    expect(screen.getByRole('timer')).toHaveTextContent('00:03');
    act(() => screen.getByRole('button', { name: 'Começar' }).click());
    tick(1);
    expect(screen.getByRole('timer')).toHaveTextContent('00:02');
    act(() => screen.getByRole('button', { name: 'Pausar' }).click());
    tick(5);
    expect(screen.getByRole('timer')).toHaveTextContent('00:02');
    act(() => screen.getByRole('button', { name: 'Retomar' }).click());
    tick(2);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'De novo' })).toBeInTheDocument();
  });

  it('BreathingGuide alterna Inspire/Expire e conclui no tempo total', () => {
    const onDone = vi.fn();
    render(<BreathingGuide inhale={2} exhale={3} totalSeconds={5} animation={false} onDone={onDone} />);
    expect(screen.getByText('Pronto(a)?')).toBeInTheDocument();
    act(() => screen.getByRole('button', { name: 'Começar' }).click());
    expect(screen.getByText('Inspire')).toBeInTheDocument();
    tick(2);
    expect(screen.getByText('Expire')).toBeInTheDocument();
    tick(3);
    expect(onDone).toHaveBeenCalledTimes(1);
    expect(screen.getAllByText(/Pausa concluída|Você fez uma pausa/).length).toBeGreaterThan(0);
  });
});

describe('PracticePlayer', () => {
  it('oferece os modos e duração escolhível, sem áudio automático', async () => {
    const user = userEvent.setup();
    const speak = vi.fn();
    Object.defineProperty(window, 'speechSynthesis', { value: { speak, cancel: vi.fn() }, configurable: true });
    render(<PracticePlayer practice={getPractice('respiracao-4-6')!} />);
    expect(screen.getByRole('button', { name: '2 min' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: '1 min' }));
    expect(screen.getByRole('button', { name: '1 min' })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: /Texto/ }));
    expect(screen.getByRole('button', { name: /Texto/ })).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: /Áudio/ }));
    const audio = document.querySelector('audio')!;
    expect(audio.getAttribute('src')).toBe('/audio/respiracao-4-6-60.mp3');
    expect(audio.autoplay).toBe(false);
    expect(speak).not.toHaveBeenCalled();
    expect(screen.getByText('Transcrição')).toBeInTheDocument();
  });

  it('práticas sem respiração mostram passos e avançam manualmente', async () => {
    const user = userEvent.setup();
    render(<PracticePlayer practice={getPractice('grounding-5-4-3-2-1')!} />);
    expect(screen.getByText(/Passo 1 de 5/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Próximo/ }));
    expect(screen.getByText(/Passo 2 de 5/)).toBeInTheDocument();
  });

  it('nunca usa linguagem de culpa ou pontuação', () => {
    const { container } = render(<PracticePlayer practice={getPractice('pausa-visual')!} />);
    expect(container.textContent).not.toMatch(/sequência|pontos|falhou|atrasad/i);
  });
});
