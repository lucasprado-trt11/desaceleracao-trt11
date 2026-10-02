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
| Áudio | Kokoro (modelo neural Apache 2.0, voz `pf_dora`, pt-BR), offline; pausas calculadas a partir da duração real de cada fala; MP3 mono 48 kbps via `ffmpeg-static` | Voz natural sem enviar texto a serviço externo. Substituível por locução humana mantendo os nomes dos arquivos |
| Áudio vs. visual | No modo Áudio a pessoa ouve o arquivo; os modos Animação/Texto usam o temporizador do portal | Os dois não são sincronizados |
| Persistência | `localStorage` (`lib/storage.ts`) | Sem backend; só por escolha da pessoa (exceto preferências) |
| Formulários | Removidos os de contato e de sugestão | Sem canal oficial, um formulário seria fingimento de envio |
| Sala de Bem-Estar | Simulação local (`BookingService`), marcada como demonstrativa | Requisito do briefing; dados institucionais pendentes |
| Testes | Vitest + Testing Library + axe-core | Fluxos críticos, privacidade e a11y básica |

## Textos e conteúdos

Os textos das práticas e dos 12 conteúdos foram escritos para o projeto com palavras próprias, inspirados em ideias de slow living e de desconexão saudável do trabalho (leituras citadas em **Sobre**). Não vêm das planilhas e precisam de revisão editorial e, nos temas de saúde, de profissionais.

## Limitações conhecidas

- Não foi possível verificar visualmente o quadro do Google Maps no navegador de teste (a requisição ao Google é feita; o desenho do mapa não foi conferido).
- Sem autenticação, banco, e-mail, PWA/offline ou analytics.
- Sem vídeos. Áudio em voz neural sintética (não foi avaliado de ouvido por mim).
- Sem auditoria com leitores de tela nem teste com pessoas usuárias.
- Os registros CNES confirmam o serviço de PICS na unidade, não a modalidade, o dia nem o horário (a planilha e o site dizem isso).
