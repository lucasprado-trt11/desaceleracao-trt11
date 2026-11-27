# Desacelera(AÇÃO) — portal de bem-estar digital do TRT11

Portal navegável com o design do sistema “Desacelera(AÇÃO)” e o conteúdo do briefing em [`PRD.md`](PRD.md): práticas guiadas com áudio, *Descarregar a mente* (brain dump privado), jogos de desaceleração, **mapa real com 124 lugares**, **95 registros de práticas gratuitas**, conteúdos e Sala de Bem-Estar.

## O que é real e o que é simulação

| Área | Origem | Situação |
|---|---|---|
| Lugares (`/mapa`) | `data/source/lugares_desaceleracao.csv` (124 linhas) | Textos, links, fontes e status copiados da planilha, sem edição |
| Práticas gratuitas (`/praticas-gratuitas`, `/agenda`) | `data/source/praticas_gratuitas.csv` (95 linhas) | Idem. A Agenda lista só os registros de evento, ação, grupo, programa semanal ou curso; **não há datas** porque as fontes não trazem datas futuras |
| Mapa | Google Maps incorporado a partir do termo de busca do link da planilha | Só carrega depois que a pessoa ativa. **Não há coordenadas nem endereços além dos da planilha** |
| Áudios | Voz neural pt-BR (Francisca, Edge) lendo os roteiros das práticas, com pausas cronometradas, sobre uma trilha ambiente original sintetizada no projeto | Arquivos MP3 em `public/audio` (33 MB) |
| Práticas guiadas e conteúdos | Textos de exemplo escritos para o projeto | Precisam de revisão editorial e de saúde |
| Sala de Bem-Estar | Simulação local, marcada como demonstrativa | O TRT11 não informou locais, horários nem regras |

Nada foi inferido além das planilhas: onde a planilha diz “confirmar horário”, o site diz o mesmo.

## App no celular

Em telas de até 720 px (e quando instalado na tela inicial) o portal vira um app: topo compacto com busca e acessibilidade, **barra de abas inferior** (Início, Pausar, Mente, Lugares, Mais), botão de voltar nas telas internas e sem rodapé. Todas as telas do site funcionam dentro dele.

- **Início do app:** `/app` (saudação por horário, necessidades, pausa do dia, atalhos, um lugar do mapa e conteúdos). **Mais:** `/app/mais`.
- **Primeiro uso:** folha de boas-vindas que explica que não há login nem coleta de dados.
- **Instalável (PWA):** manifesto, ícones gerados (`/pwa-icon/192|512`) e service worker (`public/sw.js`) com cache do essencial e página `/offline`. Áudios e mapa não ficam em cache. O service worker só é registrado em produção.
- **Instalar:** Android/Chrome "Adicionar à tela inicial"; iPhone/Safari "Compartilhar → Adicionar à Tela de Início". O navegador exige HTTPS (ou localhost) para oferecer a instalação.
- Referência de estrutura: app SAMia (abas inferiores e folha de privacidade). Textos, identidade e comportamento são próprios; aqui não há coleta.

## Executar

Requisitos: Node.js 22.18+ (para os scripts) e npm.

```bash
npm install
npm run dev
```

Abra <http://localhost:3000>.

| Comando | O que faz |
|---|---|
| `npm run dev` / `npm run build` / `npm start` | Desenvolvimento, build e produção (geram os tokens antes) |
| `npm run lint` · `npm run typecheck` · `npm test` | Qualidade |
| `npm run data` | Regenera `src/data/generated/*.json` a partir dos CSVs de `data/source/` |
| `npm run audio` | Regenera as narrações (ver "Gerar os áudios") |
| `npm run tokens` | Regenera `src/styles/tokens.css` a partir de `src/design/tokens.json` |

## Gerar os áudios

Os MP3 já estão em `public/audio`. Para regenerar (por exemplo, ao mudar um roteiro), uma vez:

```bash
python -m venv scripts/.tts
scripts/.tts/Scripts/python.exe -m pip install edge-tts numpy soundfile
```

Depois, `npm run audio`. A voz vem do serviço neural da Microsoft (`edge-tts`, acesso não oficial): só os textos dos roteiros são enviados, uma vez cada (ficam em cache em `scripts/.audio/cache`). A música é gerada do zero em `scripts/synthesize_audio.py` (acordes lentos, sinos esparsos e reverberação), sem amostras de terceiros, e abaixa quando a voz fala. Opções: `--voice pt-BR-ThalitaMultilingualNeural`, `--rate -15%`, `--music 0.05`.

## Atualizar os dados

1. Substitua os CSVs em `data/source/` mantendo as colunas.
2. `npm run data` e `npm test` (os testes comparam o site com a planilha linha a linha).

## Estrutura

```
data/source/      planilhas originais (fonte da verdade dos lugares e das práticas gratuitas)
scripts/          build-data, build-tokens, build-audio-manifest, synthesize-audio
public/audio/     narrações MP3
src/app/          rotas · src/components/ · src/data/ (tipos, filtros, JSON gerado) · src/lib/ · src/styles/
tests/            Vitest (dados vs. planilhas, privacidade, temporizadores, agendamento, a11y com axe)
docs/             decisões, acessibilidade, integrações e pendências institucionais
```

## Privacidade e acessibilidade em resumo

- *Descarregar a mente* **não salva por padrão**; o texto nunca sai do navegador.
- O Google só é contatado depois de “Ativar o mapa”. O portal não pede localização.
- Teclado completo, *skip link*, foco visível, temas escuro e de alto contraste, tamanho do texto, reduzir animações; áudio só toca no play. Ver [`docs/ACESSIBILIDADE.md`](docs/ACESSIBILIDADE.md).

## Limitações

Sem autenticação, banco, e-mail ou formulário de contato (o canal oficial não foi informado). Sem vídeos. O mapa depende do Google Maps e não foi possível verificar visualmente o carregamento do quadro em todos os navegadores. Ver [`docs/DECISOES.md`](docs/DECISOES.md) e [`docs/VALIDACAO-INSTITUCIONAL.md`](docs/VALIDACAO-INSTITUCIONAL.md).

## Publicação no GitHub Pages

O site é exportado como arquivos estáticos (áudios, fontes e todas as páginas) e publicado por `.github/workflows/pages.yml` a cada push na `main`.

1. Crie o repositório `desaceleracao-trt11` no GitHub e envie o código:
   `git remote add origin https://github.com/lucasprado-trt11/desaceleracao-trt11.git` e `git push -u origin main`.
2. No repositório: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Aguarde a aba **Actions** terminar. O endereço será `https://lucasprado-trt11.github.io/desaceleracao-trt11/`.

O subcaminho vem do nome do repositório (`NEXT_PUBLIC_BASE_PATH`). Para testar a exportação localmente, no PowerShell:
`$env:NEXT_EXPORT='1'; $env:NEXT_PUBLIC_BASE_PATH='/desaceleracao-trt11'; npm run build` (a pasta `out/` é o site pronto). Depois rode `npm run tokens` sem as variáveis para restaurar as fontes locais.
Limites do GitHub Pages: site de até 1 GB e cerca de 100 GB de banda por mês. Os 38 MB de áudio cabem com folga.
