# CLAUDE.md — Desacelera(AÇÃO)

@AGENTS.md

## Contexto do projeto

Este repositório implementa o portal Desacelera(AÇÃO), uma plataforma digital de bem-estar e pausas conscientes do TRT11. O documento de requisitos completo está em `PRD.md`.

O projeto deve equilibrar: utilidade imediata, design sereno, acessibilidade robusta, privacidade, institucionalidade, baixa carga cognitiva, boa performance em mobile e evolução modular.

## Regra principal

Não criar uma landing page genérica de bem-estar. O produto é um portal funcional com práticas guiadas, brain dump, jogos, mapa, conteúdos, agenda e agendamento da Sala de Bem-Estar.

## Tecnologia

- Next.js (App Router), TypeScript, React 19.
- CSS com design tokens (`src/design/tokens.json` → `npm run tokens` gera `src/styles/tokens.css`). O visual vem do sistema de design “Desacelera(AÇÃO)”: as classes `dz-*` em `src/styles/components.css` e os componentes em `src/components/`.
- Dados mockados tipados em `src/data/`. Sem APIs externas obrigatórias. Sem credenciais reais no repositório.
- Formulários: React Hook Form + Zod. Ícones: Lucide. Testes: Vitest + Testing Library + axe-core.

## Regras de design

- Priorizar espaço em branco. Usar azul profundo, verde rio, verde floresta, areia, terracota e dourado discreto — sempre por token.
- `terra` e `gold` nunca como cor de texto (use `terra-ink`); texto sobre preenchimento usa `on-*`.
- Nunca iniciar áudio automaticamente. Nunca depender de animação para explicar uma prática.
- Respeitar `prefers-reduced-motion` e o botão “Reduzir animações” (`data-motion="reduced"`).
- Garantir contraste AA. Evitar estetização turística óbvia da Amazônia.
- Sem gamificação de pressão, ranking, streaks ou punições. Sem carrosséis automáticos. Sem pop-ups invasivos. Sem linguagem de culpa ou produtividade tóxica (ver seção 23 do PRD).
- Tamanhos de fonte em `rem` (o controle “Tamanho do texto” altera o `font-size` da raiz).

## Acessibilidade

WCAG 2.2 AA é requisito mínimo. Antes de concluir qualquer tela, verificar: teclado, foco, hierarquia semântica, contraste, rótulos de formulário, alternativa para arrastar e soltar, alternativa para áudio/vídeo/animação, mobile (360 px) e zoom.

## Privacidade

Brain dump é conteúdo pessoal: não salvar por padrão; nunca enviar a IA, APIs, logs ou analytics; não analisar sentimentos; não criar perfis; não usar para métricas de desempenho; deixar a pessoa apagar tudo.

## Dados demo

Todo dado fictício leva `isDemo: true` e a interface avisa (`DemoNotice`/`DemoBadge`). Não inventar informações oficiais de locais, endereços, unidades, horários ou serviços institucionais.

## Forma de trabalho

1. Ler `PRD.md`. 2. Resumir a alteração. 3. Indicar arquivos. 4. Implementar por partes. 5. Rodar `npm run lint`, `npm run typecheck` e `npm test`. 6. Verificar responsividade e acessibilidade. 7. Atualizar o README quando necessário.

## Qualidade de código

Componentes pequenos e reutilizáveis; dados e props tipados; sem `any`; nomes em inglês e textos de interface em português do Brasil; testes para comportamentos críticos; sem dependências pesadas sem justificativa; nunca expor segredos.
