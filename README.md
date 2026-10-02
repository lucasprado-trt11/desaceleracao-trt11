# Desacelera(AÇÃO) — portal de bem-estar digital do TRT11

Portal navegável com o design do sistema “Desacelera(AÇÃO)” e o conteúdo do briefing em [`PRD.md`](PRD.md): práticas guiadas com áudio, *Descarregar a mente* (brain dump privado), jogos de desaceleração, **mapa real com 124 lugares**, **95 registros de práticas gratuitas**, conteúdos e Sala de Bem-Estar.

## O que é real e o que é simulação

| Área | Origem | Situação |
|---|---|---|
| Lugares (`/mapa`) | `data/source/lugares_desaceleracao.csv` (124 linhas) | Textos, links, fontes e status copiados da planilha, sem edição |
| Práticas gratuitas (`/praticas-gratuitas`, `/agenda`) | `data/source/praticas_gratuitas.csv` (95 linhas) | Idem. A Agenda lista só os registros de evento, ação, grupo, programa semanal ou curso; **não há datas** porque as fontes não trazem datas futuras |
| Mapa | Google Maps incorporado a partir do termo de busca do link da planilha | Só carrega depois que a pessoa ativa. **Não há coordenadas nem endereços além dos da planilha** |
| Áudios | Narração por voz neural (Kokoro, pt-BR, offline) gerada dos roteiros das práticas, com pausas cronometradas | Arquivos MP3 em `public/audio` |
| Práticas guiadas e conteúdos | Textos de exemplo escritos para o projeto | Precisam de revisão editorial e de saúde |
| Sala de Bem-Estar | Simulação local, marcada como demonstrativa | O TRT11 não informou locais, horários nem regras |

Nada foi inferido além das planilhas: onde a planilha diz “confirmar horário”, o site diz o mesmo.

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
| `npm run audio` | Regenera as narrações com o Kokoro (ver "Gerar os áudios") |
| `npm run tokens` | Regenera `src/styles/tokens.css` a partir de `src/design/tokens.json` |

## Gerar os áudios

Os MP3 já estão em `public/audio`. Para regenerar (por exemplo, ao mudar um roteiro), uma vez:

```bash
python -m venv scripts/.tts
scripts/.tts/Scripts/python.exe -m pip install kokoro-onnx soundfile
# baixe kokoro-v1.0.onnx (~325 MB) e voices-v1.0.bin (~28 MB) de
# https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 para scripts/.tts/models/
```

Depois, `npm run audio`. Voz padrão `pf_dora`, velocidade 0,88 (opções `--voice` e `--speed` em `scripts/synthesize_audio.py`). Roda offline; nenhum texto sai do computador.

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
