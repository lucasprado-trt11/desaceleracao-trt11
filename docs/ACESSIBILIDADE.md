# Relatório inicial de acessibilidade

Meta: WCAG 2.2 nível AA. Este relatório cobre o protótipo; não substitui auditoria manual com tecnologias assistivas.

## O que foi verificado

| Critério | Como |
|---|---|
| Regras automáticas (axe-core) | `tests/components.test.tsx`: botões, tags, avisos, campos, chips, privacidade, horários, temporizador, guia de respiração |
| Teclado | Fluxos com `userEvent` (abas, botões, radios); organizador com teclas 1–4 e 0; cartões focáveis |
| Alternativa a arrastar | Botões “Mover” em cada cartão + teclas (SortBoard) |
| Alternativa a áudio/vídeo/animação | Transcrições; modo texto em toda prática; áudio só sob demanda |
| Movimento | `prefers-reduced-motion` + botão global; modo texto por padrão quando reduzido |
| Formulários | Rótulo explícito, dica e erro em texto com ícone (`Field`), `aria-invalid`/`aria-describedby` |
| Estado sem depender de cor | Chips/slots ativos ganham ícone e palavra; colunas do organizador têm ícone e título |
| Alvos de toque | Mínimo de 44 px em botões, chips, ícones e horários |
| Idioma | `lang="pt-BR"` |

## Contraste

Os pares de cor vêm de `src/design/tokens.json`, que documenta a razão de contraste de cada token em cada tema (ex.: `terra` não passa como texto no tema claro — por isso o uso de `terra-ink`; `gold` nunca é texto). O jsdom não calcula contraste, então essa regra do axe está desligada nos testes e deve ser conferida em navegador (Lighthouse/axe DevTools) a cada mudança de token.

## Pendências

- Auditoria manual com NVDA/JAWS/VoiceOver/TalkBack.
- Verificação de zoom de 200% e de 360 px em todas as telas com testes automatizados de navegador.
- Validação com pessoas usuárias, inclusive pessoas com deficiência.
- Conteúdo em Libras e legendas (dependem de produção institucional).
- Lighthouse (metas: desempenho ≥ 90, acessibilidade ≥ 95, boas práticas ≥ 90, SEO ≥ 90) a ser medido em build de produção no ambiente de hospedagem.
