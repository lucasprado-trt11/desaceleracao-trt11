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

## Redesign "Rio lento"

Para reduzir o aspecto genérico de interface gerada, o visual foi redesenhado a partir de princípios (sem copiar layout, texto ou imagem) de três referências consultadas: **Grail** (Awwwards; só a ficha da galeria abriu, o site foi bloqueado: paleta de 2 cores, narrativa por rolagem, rodapé como peça de design), **CALM yoga** e **Popcorn Reviews** (Dribbble; vistos no navegador). Decisões: capítulos editoriais numerados em vez de cartões-em-caixas; título gigante em serifa com ênfase em itálico; números grandes como protagonistas (contagens reais calculadas dos dados); necessidades em grade bento; cartões de prática inclinados em leque com a duração como numeral; recortes orgânicos (arco, pétala); ilustração própria em SVG (`HeroArt`: sol, anéis de respiração e água em camadas); grão sutil; capítulo escuro "Pausa do dia"; rodapé com a marca gigante. Tudo por tokens de cor, então vale para os temas claro, escuro e alto contraste, e as animações respeitam "reduzir movimento". Estilos em `src/styles/refresh.css`. Não foi testado com pessoas usuárias.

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
