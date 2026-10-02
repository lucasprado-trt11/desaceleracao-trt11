import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AppWelcome } from '@/components/app/AppWelcome';
import { APP_TABS, greeting, isTabRoot, tabFor } from '@/lib/appTabs';
import { KEYS } from '@/lib/storage';

describe('abas do app', () => {
  it('tem cinco abas e cada caminho cai na aba certa', () => {
    expect(APP_TABS.map((t) => t.label)).toEqual(['Início', 'Pausar', 'Mente', 'Lugares', 'Mais']);
    expect(tabFor('/app')).toBe('inicio');
    expect(tabFor('/pausar-agora/respiracao-4-6')).toBe('pausar');
    expect(tabFor('/jogar-e-focar/rio-do-folego')).toBe('pausar');
    expect(tabFor('/descarregar-a-mente')).toBe('mente');
    expect(tabFor('/mapa/museu-da-amazonia-musa')).toBe('lugares');
    expect(tabFor('/praticas-gratuitas')).toBe('lugares');
    expect(tabFor('/conteudos/x')).toBe('mais');
    expect(tabFor('/sala-de-bem-estar/agendar')).toBe('mais');
  });

  it('o botão voltar só aparece fora das raízes das abas', () => {
    for (const p of ['/', '/app', '/pausar-agora', '/descarregar-a-mente', '/mapa', '/app/mais']) expect(isTabRoot(p)).toBe(true);
    for (const p of ['/pausar-agora/respiracao-4-6', '/conteudos', '/sobre']) expect(isTabRoot(p)).toBe(false);
  });

  it('a saudação segue o horário', () => {
    expect(greeting(6)).toBe('Bom dia');
    expect(greeting(12)).toBe('Boa tarde');
    expect(greeting(17)).toBe('Boa tarde');
    expect(greeting(18)).toBe('Boa noite');
    expect(greeting(2)).toBe('Boa noite');
  });
});

describe('folha de boas-vindas', () => {
  it('explica que nada é coletado e só aparece até ser dispensada', async () => {
    // jsdom não implementa <dialog>.showModal
    HTMLDialogElement.prototype.showModal = vi.fn(function (this: HTMLDialogElement) { this.setAttribute('open', ''); });
    HTMLDialogElement.prototype.close = vi.fn(function (this: HTMLDialogElement) { this.removeAttribute('open'); });
    const user = userEvent.setup();
    render(<AppWelcome />);
    expect(screen.getByText(/Sem login e sem coleta de dados/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Começar/ }));
    expect(window.localStorage.getItem(KEYS.welcome)).toBe('true');
  });
});
