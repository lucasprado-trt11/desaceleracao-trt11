# Decisões técnicas e limitações

## Regra de dados: não inventar, não inferir

- Lugares e práticas gratuitas vêm **só** dos CSVs em `data/source/`. `scripts/build-data.mjs` copia os textos literalmente e gera apenas o `slug` (a partir do nome) e o `mapQuery` (o termo `query` já presente no link do Google Maps da planilha).
- As planilhas não têm coordenadas nem endereços de rua (exceto o IGA Manaus, no campo de cuidados). Por isso **não há pinos posicionados por latitude/longitude** e nenhum endereço é exibido além do que consta na planilha. O mapa é o do Google, incorporado pelo termo de busca; a pessoa também pode abrir o link original.
- O filtro “Tipo” do mapa procura palavras no texto do campo Categoria (ex.: “Parque”, “Praia”); não reclassifica nada.
- A página Agenda mostra registros de evento, ação itinerante, grupo, programa semanal e curso, cada um com seu status de verificação. Não há datas, porque as fontes não as trazem.
- Testes (`tests/data.test.ts`) comparam o site com os CSVs linha a linha.

## Outras decisões

| Tema | Decisão | Motivo |
|---|---|---|
| Framework | Next.js (App Router) + TypeScript + React | Stack do briefing; 300+ páginas estáticas |
| Estilo | CSS com tokens (`src/design/tokens.json` → `tokens.css`) | Fidelidade ao sistema de design |
| Mapa | iframe do Google Maps após consentimento | Mapa real sem chave de API; o Google só é contatado depois do clique |
| Áudio | Voz neural pt-BR `pt-BR-FranciscaNeural` (`edge-tts`) + trilha ambiente original gerada por código; pausas calculadas pela duração real de cada fala; música com ducking e fades; MP3 estéreo 64 kbps | Voz mais natural que as offline testadas (SAPI e Kokoro). Trade-off: usa acesso não oficial ao serviço da Microsoft (só roteiros genéricos, sem dados pessoais). Substituível por locução humana mantendo os nomes dos arquivos |
| Áudio vs. visual | No modo Áudio a pessoa ouve o arquivo; os modos Animação/Texto usam o temporizador do portal | Os dois não são sincronizados |
| App mobile | Mesmas rotas do site com "modo app" por CSS (≤720 px ou standalone): abas inferiores, topo compacto, sem rodapé; início próprio em `/app` | Evita duplicar telas; um único código serve site e app. PWA com manifesto e service worker simples |
| Persistência | `localStorage` (`lib/storage.ts`) | Sem backend; só por escolha da pessoa (exceto preferências) |
| Formulários | Removidos os de contato e de sugestão | Sem canal oficial, um formulário seria fingimento de envio |
| Sala de Bem-Estar | Simulação local (`BookingService`), marcada como demonstrativa | Requisito do briefing; dados institucionais pendentes |
| Testes | Vitest + Testing Library + axe-core | Fluxos críticos, privacidade e a11y básica |

## Redesign "Um dia no rio" (substitui o "Rio lento")

A primeira versão do redesenho ainda era feita de blocos (bento, cartões, pílulas, pastéis) e continuava com cara de interface gerada. A segunda parte de uma exploração mais funda das referências: **Grail** (Awwwards; só a ficha da galeria abriu, o site foi bloqueado e uma segunda tentativa por agente falhou com conexão recusada: 2 cores, #182124 e #f2f0f0, narrativa por rolagem, 3D/WebGL, preloader, rodapé como peça de design), **CALM yoga** (imagem completa do shot: tipografia como layout, imagem inclinada encaixada na frase, campos de cor de ponta a ponta, notas soltas) e **Popcorn Reviews** (serifa, degradê suave, frase e número como protagonistas).

Decisões (sem copiar layout, texto ou imagem):
- **Sem caixas:** superfícies só **sand** e **azul-profundo**, um acento (rio) e o sol dourado; cartões viram colunas com linha fina; listas viram **índices editoriais** (numeral, título grande, seta); campos de formulário só com sublinhado; formas retas (`--radius-*` reduzidos), com recortes redondos só onde há intenção.
- **Tipografia como layout:** título gigante (até ~10rem), frases enormes com ênfase em itálico, números em frase corrida, e uma **imagem ilustrada encaixada dentro do manifesto**.
- **UX:** a escolha da necessidade é uma **frase interativa** ("Hoje estou sem tempo, ansioso(a)…"), não quatro cartões; **menu em tela cheia** com links numerados; letreiro lento com as assinaturas do portal; faixa do mapa de ponta a ponta; a respiração da "Pausa do dia" direto sobre o azul.
- **Movimento:** o sol sobe com a rolagem (CSS `animation-timeline`, onde há suporte), a água ondula e os anéis respiram; tudo para com "reduzir animações".
- Estilos em `src/styles/refresh.css`, só com tokens de cor (temas claro, escuro e alto contraste). Conferido em 18 telas a 375 px (sem rolagem lateral) e nos três temas. Não foi testado com pessoas usuárias.

## Referência: app SAMia

Explorei as telas públicas do app SAMia (samia.app.br) como modelo de estrutura. O que ele mostra sobre desacelerar: Respiração Quadrada, Respiração 4-7-8 e uma jornada de Desconexão Digital; as categorias Meditação e Cognitivo estavam vazias e não havia jogos visíveis. **Nenhum texto, áudio ou imagem deles foi copiado.** Acrescentei ao portal, com texto próprio, a prática Respiração 4-7-8 (com áudio) e o conteúdo "Pausas das telas". A Respiração Quadrada, os jogos e as meditações de chegada e de encerramento já existiam.

## Fonte externa: pausas energizantes

`/pausas-energizantes` adapta (traduz e reescreve) 17 das 19 atividades do recurso *Energizing Break Activities*, de Workplace Strategies for Mental Health / The Canada Life Assurance Company. Duração, materiais e benefícios são os da fonte; onde ela não informa, o site também não. Ficaram de fora "Stairway/Activity Challenge" (lista de nomes por uso de escadas) e "Walk or Wheel to Wellness" (pedômetro), por contrariarem o princípio de não medir nem comparar pessoas. O crédito e o link da fonte estão na própria página. Pendente: confirmar com o TRT11 a autorização de uso do conteúdo da fonte.

## Textos e conteúdos

Os textos das práticas e dos 12 conteúdos foram escritos para o projeto com palavras próprias, inspirados em ideias de slow living e de desconexão saudável do trabalho (leituras citadas em **Sobre**). Não vêm das planilhas e precisam de revisão editorial e, nos temas de saúde, de profissionais.

## Limitações conhecidas

- Não foi possível verificar visualmente o quadro do Google Maps no navegador de teste (a requisição ao Google é feita; o desenho do mapa não foi conferido).
- Sem autenticação, banco, e-mail ou analytics. O modo offline guarda só as páginas já visitadas; instalar como app exige HTTPS (ou localhost), e a intranet em HTTP não oferece instalação.
- Sem vídeos. Áudio em voz neural sintética com música de fundo (não foi avaliado de ouvido por mim).
- Sem auditoria com leitores de tela nem teste com pessoas usuárias.
- Os registros CNES confirmam o serviço de PICS na unidade, não a modalidade, o dia nem o horário (a planilha e o site dizem isso).

## Direção "Grail" (início)

- Início reescrito conforme o canvas "Direção Grail": hero noturno com título em caixa-alta, peças ilustradas (água, anéis, pedras, pontos, horizonte) e cartões de práticas reais flutuando em 3D, inclinação pelo ponteiro (até 6°), numeral fantasma "01:45", folha de areia que sobe com o índice de práticas, chips de editoria e botão fixo "Pausar agora".
- Movimento em `HomeMotion` (ponteiro e rolagem via variáveis CSS); desligado por "reduzir movimento" (sistema e botão do portal). Nada depende de animação para entender o conteúdo.
- Estilos em `src/styles/grail.css` (carregado depois de `refresh.css`). No modo app/mobile o cabeçalho continua claro e o botão fixo some (a aba "Pausar" cumpre o papel).
- Pendente: aplicar a mesma linguagem ao `/app` e às páginas internas.
