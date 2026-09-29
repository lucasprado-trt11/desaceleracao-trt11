import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BrainDump } from '@/components/brain-dump/BrainDump';
import { SortBoard, type SortItem } from '@/components/brain-dump/SortBoard';
import { textToItems } from '@/lib/braindump';
import { KEYS } from '@/lib/storage';

describe('textToItems', () => {
  it('cria um cartão por linha, sem vazios, marcadores ou perguntas guiadas', () => {
    const items = textToItems('- Responder e-mail\n\n2. Preparar reunião\nO que está pendente?\n3 relatórios');
    expect(items.map((i) => i.text)).toEqual(['Responder e-mail', 'Preparar reunião', '3 relatórios']);
    expect(items.every((i) => i.category === 'unclassified')).toBe(true);
  });

  it('não duplica cartões já existentes', () => {
    const first = textToItems('Beber água');
    expect(textToItems('beber água\nOutra coisa', first)).toHaveLength(2);
  });
});

describe('Descarregar a mente — privacidade', () => {
  it('não grava nada por padrão', async () => {
    const user = userEvent.setup();
    render(<BrainDump />);
    await user.type(screen.getByLabelText(/Seu texto/), 'algo muito pessoal');
    await user.click(screen.getByRole('button', { name: /Organizar o que escrevi/ }));
    expect(window.localStorage.getItem(KEYS.brainDump)).toBeNull();
    expect(screen.getByRole('radio', { name: /Não salvar/ })).toBeChecked();
    expect(screen.getByRole('radio', { name: /Salvar na minha área/ })).toBeDisabled();
  });

  it('só guarda neste dispositivo quando a pessoa escolhe, e apaga tudo depois', async () => {
    const user = userEvent.setup();
    render(<BrainDump />);
    await user.type(screen.getByLabelText(/Seu texto/), 'guardar isto');
    await user.click(screen.getByRole('radio', { name: /Salvar neste dispositivo/ }));
    expect(JSON.parse(window.localStorage.getItem(KEYS.brainDump)!).text).toBe('guardar isto');

    await user.click(screen.getByRole('button', { name: /Apagar tudo/ }));
    expect(window.localStorage.getItem(KEYS.brainDump)).toBeNull();
    expect(screen.getByLabelText(/Seu texto/)).toHaveValue('');
  });

  it('voltar para "Não salvar" apaga a cópia local', async () => {
    const user = userEvent.setup();
    render(<BrainDump />);
    await user.type(screen.getByLabelText(/Seu texto/), 'temporário');
    await user.click(screen.getByRole('radio', { name: /Salvar neste dispositivo/ }));
    expect(window.localStorage.getItem(KEYS.brainDump)).not.toBeNull();
    await user.click(screen.getByRole('radio', { name: /Não salvar/ }));
    expect(window.localStorage.getItem(KEYS.brainDump)).toBeNull();
  });

  it('perguntas guiadas entram no texto', async () => {
    const user = userEvent.setup();
    render(<BrainDump />);
    await user.click(screen.getByRole('button', { name: 'Perguntas guiadas' }));
    await user.click(screen.getByRole('button', { name: /O que depende de outra pessoa\?/ }));
    expect(screen.getByLabelText(/Seu texto/)).toHaveValue('O que depende de outra pessoa?\n');
  });
});

describe('SortBoard — alternativas ao arrastar', () => {
  const start: SortItem[] = [{ id: 'a', text: 'Preparar a reunião', category: 'unclassified' }];

  function Harness() {
    // estado local mínimo para exercitar onChange
    const [items, setItems] = useState(start);
    return <SortBoard items={items} onChange={setItems} />;
  }

  it('move por botões', async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await user.click(screen.getByRole('button', { name: 'Mover para Planejar' }));
    expect(screen.getByRole('heading', { name: /Planejar\s*1/ })).toBeInTheDocument();
    expect(screen.queryByText('Para organizar')).not.toBeInTheDocument();
  });

  it('move pelo teclado com as teclas 1 a 4 e devolve com 0', () => {
    render(<Harness />);
    const card = screen.getByText('Preparar a reunião').closest('li')!;
    card.focus();
    fireEvent.keyDown(card, { key: '4' });
    expect(screen.getByRole('heading', { name: /Deixar ir\s*1/ })).toBeInTheDocument();
    const moved = screen.getByText('Preparar a reunião').closest('li')!;
    fireEvent.keyDown(moved, { key: '0' });
    expect(screen.getByText('Para organizar')).toBeInTheDocument();
  });
});
