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

## Direção "Grail" (site inteiro)

Fonte: canvas "Desacelera(AÇÃO) — Direção Grail" (Main, Mobile e Sistema). Substitui o visual "Um dia no rio" por inteiro (`refresh.css` removido; tudo em `src/styles/grail.css`).

- **Estrutura:** capítulos 01 a 05 com etiquetas nos cantos, títulos em Source Serif 4 caixa alta (H1 88–132 px no desktop, 44–52 px no celular), cartões de prática em profundidade, folha de areia que sobe a −1° e numeral fantasma "01:45" atrás do celular.
- **Início (`HomeView`, usado em `/` e `/app`):** hero noturno "Como está o seu ritmo hoje?", cena 3D em CSS (perspectiva e rotação, sem WebGL) com cinco peças e três cartões; quatro atalhos por necessidade (levam a práticas e páginas reais); cap. 01 "Tudo urgente. Nada respira."; cap. 02 celular com respiração; cap. 03 quatro pausas reais (texto e duração vêm de `practices.ts`); cap. 04 mapa e Sala (horários simulados, três por vez); cap. 05 cinco editorias que filtram `/conteudos?editoria=`.
- **Global:** cabeçalho noturno com frase de apoio e "Agendar sala"; menu em tela cheia em caixa alta; rodapé "Seu tempo também importa."; botão fixo central "Pausar agora" (some nas telas de prática e de jogos); páginas internas com etiqueta de canto, H1 em caixa alta e fundo de areia.
- **Removido:** barra de abas do app (`BottomTabs`), "Pausa do dia", frase que escolhe, letreiro e cena do rio. O app instalado usa o mesmo início; a navegação fica no menu.
- **Dado real mantido:** nada do canvas virou dado inventado. Os textos dos cartões da cena são cópia do canvas e correspondem a práticas reais (Respiração 4–6, Grounding 5-4-3-2-1, Relaxar mandíbula e mãos). O aviso de "dados demonstrativos" do mapa virou nota de fonte, porque os lugares vêm das planilhas.
- **Movimento:** `HomeMotion` (ponteiro até 6° e rolagem por variáveis CSS). Desligado por "reduzir movimento" (sistema e botão do portal); cenas ficam estáticas.
- **Temas:** claro, escuro e alto contraste redefinem `--night`, `--water`, `--paper`, `--foot` e `--ghost`.

## Logomarca oficial do TRT11

- Fonte: "LOGO TRT11 - APLICAÇÕES.pdf" (folha com as versões da marca sobre fundos claros e escuros). O PDF é vetorial; as versões foram extraídas como SVG (caminhos e preenchimentos, sem rasterizar) em `public/brand/`.
- Escolha: no cabeçalho (fundo noturno) vai a versão horizontal para fundo escuro, "TRT-11ª REGIÃO · Amazonas e Roraima", ao lado do nome do portal; no rodapé, a versão com o nome por extenso; na página Sobre, a versão colorida com o nome por extenso. A versão horizontal é a mais legível em 32 px de altura; a vertical não cabe no cabeçalho.
- No celular o cabeçalho não mostra a marca (falta espaço); ela aparece no rodapé.
- As cores vieram do PDF em CMYK e foram convertidas para RGB por fórmula simples. Se a Comunicação tiver os valores RGB/Pantone oficiais, vale trocar nos SVG para a cor sair idêntica.
