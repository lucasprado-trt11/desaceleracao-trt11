# Briefing de Web Design e Desenvolvimento
## Desacelera(AÇÃO) — Portal de Bem-Estar Digital do TRT11

**Versão:** 1.0  
**Finalidade:** documento único de requisitos para concepção, design e desenvolvimento do portal por IA, especialmente em ambiente Claude Code.  
**Status:** briefing funcional e técnico para prototipação e implementação iterativa.

---

## 1. Visão do produto

Desenvolver um portal web responsivo, acessível, acolhedor e institucional denominado **Desacelera(AÇÃO)**.

O portal é um produto digital do Tribunal Regional do Trabalho da 11ª Região — TRT11, voltado ao bem-estar, à atenção, à organização mental e às pausas conscientes no cotidiano de magistradas, magistrados, servidoras, servidores, estagiárias, estagiários, trabalhadoras e trabalhadores terceirizados e demais pessoas vinculadas ao Tribunal.

O projeto é **o site**. Ele não deve ser tratado como página de campanha, hotsite meramente informativo, intranet convencional ou landing page genérica. O produto deve funcionar como uma experiência digital contínua e útil, capaz de oferecer uma pausa imediata, organizar pensamentos, apresentar conteúdos, conectar o usuário ao território e viabilizar o agendamento da Sala de Bem-Estar.

O portal deve ser percebido como um ambiente de respiro e cuidado: visualmente sereno, funcional em poucos segundos, acessível, seguro e sem estética infantilizada, clínica ou motivacional genérica.

### 1.1. Proposta de valor

O portal reúne, em uma única experiência:

- Práticas guiadas de respiração, meditação, mindfulness e grounding.
- Pausas curtas de 30 segundos a 15 minutos.
- Ferramenta de *brain dump* para descarregar e organizar pensamentos.
- Jogos digitais breves para foco, atenção e desaceleração.
- Conteúdos editoriais em texto, vídeo, áudio, posts, cards, quizzes e checklists.
- Mapa de pontos de desaceleração em Manaus, Boa Vista e municípios do interior do Amazonas.
- Agendamento digital da Sala de Bem-Estar do TRT11.
- Agenda de ações, eventos, rodas de conversa, oficinas e práticas coletivas.
- Área pessoal opcional para favoritos, preferências e reservas.

### 1.2. Contexto conceitual

Desacelerar não significa deixar de agir. Significa fazer pausas breves e intencionais, reduzir a sensação de urgência permanente, reorganizar pensamentos, recuperar atenção e retomar o trabalho com mais presença, clareza e cuidado.

O portal deve comunicar uma ideia simples:

> Nem tudo precisa ser resolvido neste instante. Uma pausa também pode ser uma ação.

---

## 2. Marca e conceito

### 2.1. Nome

# Desacelera(AÇÃO)

A grafia com parênteses é intencional:

- **Desacelera** comunica pausa, presença, foco, cuidado e mudança de ritmo.
- **(AÇÃO)** comunica que desacelerar não é passividade: é uma escolha concreta de reorganizar, cuidar e retomar.

### 2.2. Assinatura principal

> **Seu tempo também importa.**

### 2.3. Assinaturas alternativas autorizadas

- Pausar também é seguir em frente.
- Respire. Reorganize. Retome.
- Mais presença no trabalho, mais cuidado com você.
- Um espaço digital do TRT11 para cuidar do ritmo, da mente e do bem-estar.

### 2.4. Texto-manifesto curto

> Desacelerar não é abandonar a ação. É agir com mais presença, clareza e cuidado. Aqui, você encontra pausas, práticas, conteúdos e ferramentas para reorganizar o ritmo e retomar o dia no seu tempo.

### 2.5. Personalidade da marca

O portal deve ser:

- Calmo.
- Humano.
- Institucional.
- Acolhedor.
- Funcional.
- Claro.
- Contemporâneo.
- Inclusivo.
- Territorialmente conectado a Amazonas e Roraima.
- Respeitoso com a privacidade.
- Visualmente sofisticado, sem parecer luxuoso ou distante.

O portal não deve ser:

- Infantil.
- Excessivamente lúdico.
- Clínico.
- Terapêutico no sentido de prometer tratamento.
- Moralista.
- Cheio de notificações ou estímulos.
- Visualmente ruidoso.
- Baseado em métricas de desempenho pessoal.
- Competitivo.
- Agressivamente produtivista.
- Estereotipado no uso de símbolos amazônicos.

---

## 3. Públicos e contextos de uso

### 3.1. Público primário

- Magistradas e magistrados.
- Servidoras e servidores.
- Estagiárias e estagiários.
- Trabalhadoras e trabalhadores terceirizados.
- Gestoras, gestores e equipes administrativas e judiciárias.
- Pessoas em teletrabalho, trabalho híbrido ou presencial.

### 3.2. Público secundário

- Pessoas que visitam o portal institucional do TRT11.
- Parceiros institucionais.
- Pessoas interessadas em práticas de bem-estar, nos conteúdos disponibilizados ao público externo.

### 3.3. Premissas de uso

O usuário pode acessar o portal:

- Em computador de trabalho.
- Em celular pessoal ou institucional.
- Em ambiente compartilhado e silencioso.
- Durante uma pausa curta.
- Antes de uma reunião, audiência ou atividade de concentração.
- Após uma sequência intensa de tarefas.
- Ao fim do expediente.
- Em conexão limitada de internet.
- Sem fones de ouvido.
- Sem possibilidade de fechar os olhos ou se movimentar muito.
- Em condições de estresse, sobrecarga ou dispersão.

A experiência deve funcionar bem em todos esses cenários.

---

## 4. Objetivos do produto

### 4.1. Objetivos de experiência

1. Permitir que qualquer pessoa encontre e inicie uma prática em até dois cliques.
2. Oferecer recursos úteis em períodos de 30 segundos a 15 minutos.
3. Ajudar o usuário a transformar sensação de sobrecarga em uma próxima ação pequena e possível.
4. Oferecer práticas que possam ser feitas em silêncio, sentado e em ambiente compartilhado.
5. Conectar a experiência digital a lugares e atividades do território de Manaus, Boa Vista e interior do Amazonas.
6. Viabilizar agendamento claro e simples da Sala de Bem-Estar.
7. Oferecer conteúdo de qualidade em formatos variados e acessíveis.
8. Criar uma experiência visualmente mais calma que a navegação institucional convencional, sem perder eficiência.

### 4.2. Objetivos técnicos

1. Desenvolver uma aplicação web responsiva, performática e acessível.
2. Priorizar arquitetura modular, componentes reutilizáveis e dados tipados.
3. Permitir evolução gradual de conteúdo e recursos.
4. Separar conteúdos públicos de recursos que exigem autenticação institucional.
5. Implementar privacidade por padrão, especialmente no *brain dump*.
6. Preparar interfaces para integração futura com sistemas do TRT11.
7. Evitar dependência obrigatória de APIs externas no MVP.

---

## 5. Escopo do MVP

O MVP deve ser navegável, visualmente consistente e funcional com dados mockados ou locais sempre que integrações institucionais reais ainda não estiverem disponíveis.

### 5.1. Entregas obrigatórias

- Página inicial.
- Página **Pausar agora**.
- Catálogo de práticas guiadas.
- Pelo menos dez práticas cadastradas; ao menos seis inteiramente funcionais.
- Ferramenta de *brain dump* funcional.
- Organização manual do *brain dump* em categorias.
- Pelo menos três jogos interativos.
- Mapa funcional com dados demonstrativos.
- Página de conteúdos.
- Página de detalhe de conteúdo.
- Página de agenda.
- Página da Sala de Bem-Estar.
- Fluxo demonstrável de agendamento com dados mockados.
- Página de acessibilidade.
- Página de privacidade.
- Página **Sobre o Desacelera(AÇÃO)**.
- Sistema de navegação responsivo.
- Modo escuro.
- Controles de acessibilidade básicos.
- Busca de conteúdos e práticas.
- Dados fictícios identificados explicitamente como demonstrativos.

### 5.2. Recursos posteriores ao MVP

- Autenticação institucional real.
- Integração com SSO do TRT11.
- Integração com calendário corporativo.
- Integração com e-mail institucional.
- Integração com sistema real de reserva de salas.
- CMS institucional.
- Sincronização de favoritos entre dispositivos.
- Mapa colaborativo com moderação e curadoria institucional.
- Área administrativa completa.
- Painel analítico real.
- Lembretes personalizados.
- Conteúdos em Libras produzidos institucionalmente.
- PWA e práticas selecionadas disponíveis offline.
- Integração futura com QR Code para check-in na Sala de Bem-Estar.

---

## 6. Arquitetura de informação

### 6.1. Navegação principal

1. Início
2. Pausar agora
3. Descarregar a mente
4. Jogar e focar
5. Mapa
6. Conteúdos
7. Sala de Bem-Estar
8. Agenda
9. Sobre

### 6.2. Ações persistentes no cabeçalho

- Botão primário: **Pausar agora**.
- Botão secundário: **Agendar sala**.
- Acesso à busca.
- Acesso às preferências de acessibilidade.
- Acesso à área pessoal, quando autenticado.
- Menu responsivo em telas pequenas.

### 6.3. Estrutura de rotas

```txt
/
/pausar-agora
/pausar-agora/[slug-da-pratica]
/descarregar-a-mente
/jogar-e-focar
/jogar-e-focar/rio-do-folego
/jogar-e-focar/cinco-sentidos
/jogar-e-focar/organize-as-nuvens
/mapa
/mapa/[slug-do-ponto]
/conteudos
/conteudos/[slug-do-conteudo]
/agenda
/agenda/[slug-do-evento]
/sala-de-bem-estar
/sala-de-bem-estar/agendar
/sala-de-bem-estar/minhas-reservas
/sobre
/acessibilidade
/privacidade
/contato
/buscar
/minha-area
/minha-area/favoritos
/minha-area/preferencias
```

---

## 7. Página inicial

### 7.1. Hero

**Título:**

> Como está o seu ritmo hoje?

**Texto de apoio:**

> Escolha um momento para respirar, organizar a mente, recuperar o foco ou encontrar um lugar para desacelerar.

**Ações principais:**

- Estou sem tempo → abre prática de um minuto.
- Estou ansioso(a) → abre prática de grounding.
- Estou sobrecarregado(a) → abre *brain dump*.
- Quero me cuidar → abre catálogo de práticas.

### 7.2. Fundo do hero

Criar uma composição visual com ilustração ou animação extremamente sutil inspirada em:

- Fluxo de água.
- Rios.
- Movimento lento de folhas.
- Luz refletida em água.
- Ondas discretas.
- Ciclos naturais.

Não utilizar:

- Vídeos automáticos.
- Áudios automáticos.
- Carrosséis automáticos.
- Movimentos rápidos.
- Efeitos pesados.
- Ilustrações turísticas ou estereotipadas sobre a Amazônia.

Respeitar automaticamente `prefers-reduced-motion` e oferecer controle para reduzir animações.

### 7.3. Seções obrigatórias da home

1. Hero e escolhas por necessidade.
2. Pausa do dia.
3. Práticas por duração.
4. Destaque para *brain dump*.
5. Jogos para desacelerar.
6. Mapa de desaceleração.
7. Conteúdo editorial em destaque.
8. Próximos eventos.
9. Agendamento da Sala de Bem-Estar.
10. Rodapé institucional.

### 7.4. Pausa do dia

Exemplo de conteúdo:

> **Pausa de hoje: respiração 4–6**  
> Inspire por quatro tempos. Expire por seis. Repita por dois minutos.

Botões:

- Começar agora.
- Ler as instruções.
- Salvar para depois.

Opções disponíveis:

- Modo silencioso.
- Áudio com orientação.
- Animação respiratória.
- Texto em leitura simples.
- Transcrição.
- Conteúdo em Libras, quando houver produção institucional disponível.

---

## 8. Pausar agora

### 8.1. Objetivo

Permitir que o usuário encontre uma prática por tempo disponível, necessidade ou contexto de uso.

### 8.2. Filtros por tempo

- 30 segundos.
- 1 minuto.
- 3 minutos.
- 5 minutos.
- 10 minutos.
- 15 minutos ou mais.

### 8.3. Filtros por necessidade

- Estou ansioso(a).
- Estou disperso(a).
- Estou cansado(a).
- Estou irritado(a).
- Estou sobrecarregado(a).
- Preciso de foco.
- Preciso encerrar o expediente.
- Quero uma pausa.

### 8.4. Filtros por contexto

- Estou no computador.
- Estou em ambiente compartilhado.
- Estou sem fones.
- Estou sentado(a).
- Posso me movimentar.
- Quero uma prática silenciosa.

### 8.5. Práticas do MVP

| Prática | Duração sugerida | Objetivo | Formatos |
|---|---:|---|---|
| Respiração 4–6 | 2 min | Reduzir o ritmo da respiração e retomar presença | Texto, animação, áudio opcional |
| Respiração quadrada | 1 a 3 min | Recuperar foco | Texto, animação |
| Pausa visual | 1 min | Descansar a visão após exposição a telas | Timer e instruções |
| Alongamento de ombros e pescoço | 2 min | Reduzir tensão física percebida | Vídeo, texto e ilustração |
| Grounding 5-4-3-2-1 | 3 a 5 min | Retornar ao presente pelos sentidos | Texto, áudio e cards |
| Meditação de chegada | 5 min | Fazer transição para uma tarefa com presença | Áudio e texto |
| Meditação de encerramento | 5 a 10 min | Separar trabalho e descanso | Áudio e checklist |
| Caminhada consciente | 5 a 15 min | Reconectar corpo e ambiente | Áudio e texto para celular |
| Pausa para água | 1 min | Criar interrupção saudável e breve | Texto e lembrete visual |
| Relaxamento de mandíbula e mãos | 30 seg | Reduzir tensão corporal pontual | Microprática silenciosa |

### 8.6. Cartão de prática

Cada cartão deve apresentar:

- Nome.
- Duração.
- Categoria.
- Objetivo.
- Tags de contexto.
- Ícone ou ilustração.
- Botão **Começar**.
- Botão **Salvar**, quando houver área pessoal.

### 8.7. Tela individual de prática

Deve conter:

- Título.
- Duração.
- Objetivo.
- Indicadores de contexto.
- Instruções passo a passo.
- Temporizador acessível.
- Modo texto.
- Modo animação.
- Modo áudio, quando houver.
- Controle de volume.
- Pausar, retomar, reiniciar e encerrar.
- Opção de desligar som.
- Opção de reduzir movimento.
- Link ou painel de transcrição.
- Feedback final simples.

Mensagem final sugerida:

> Você fez uma pausa. Retome quando estiver pronto(a).

Nunca apresentar mensagens como:

- Você perdeu sua sequência.
- Você falhou.
- Você deveria fazer isso todos os dias.
- Você ganhou pontos.
- Você está atrasado.

---

## 9. Descarregar a mente — Brain dump

### 9.1. Nome na interface

# Descarregar a mente

### 9.2. Tela inicial

**Título:**

> O que está ocupando sua mente agora?

**Texto:**

> Escreva sem organizar, sem corrigir e sem se cobrar. Apenas coloque para fora.

### 9.3. Modos

- Escrever por 2 minutos.
- Escrever por 5 minutos.
- Escrever livremente.
- Usar perguntas guiadas.

### 9.4. Perguntas guiadas

- O que preciso lembrar?
- O que está me preocupando?
- O que está pendente?
- O que estou tentando resolver ao mesmo tempo?
- O que pode esperar?
- O que depende de outra pessoa?
- O que não precisa ser resolvido agora?
- Qual é a menor próxima ação possível?

### 9.5. Após a escrita

Permitir que o usuário organize pensamentos e tarefas em quatro categorias:

| Categoria | Sentido |
|---|---|
| Fazer agora | Uma ação pequena, objetiva e possível no momento |
| Planejar | Algo importante que precisa de data, prazo ou bloco de tempo |
| Delegar ou consultar | Algo que depende de outra pessoa, validação ou decisão |
| Deixar ir | Algo que não precisa ser resolvido agora ou pode ser abandonado |

A interação pode usar arrastar e soltar, mas precisa de alternativa completa por teclado e botões para garantir acessibilidade.

### 9.6. Privacidade

A opção padrão deve ser **Não salvar**.

Oferecer três opções explícitas:

1. **Não salvar:** apagar conteúdo ao sair da página ou encerrar a sessão.
2. **Salvar neste dispositivo:** utilizar armazenamento local ou IndexedDB, com aviso claro.
3. **Salvar na minha área:** disponível somente com autenticação e consentimento explícito.

Regras obrigatórias:

- Não enviar textos do *brain dump* a APIs externas.
- Não usar IA generativa para interpretar os textos.
- Não realizar diagnóstico, classificação emocional ou perfil psicológico.
- Não utilizar o conteúdo em analytics.
- Não utilizar o conteúdo para avaliação de desempenho.
- Permitir apagar integralmente os dados locais e os dados associados à conta.

### 9.7. Ritual de encerramento

**Título:**

> Encerrar também é cuidar.

Fluxo:

1. Registrar pendências.
2. Escolher até três prioridades futuras.
3. Identificar o que precisa ser comunicado.
4. Escrever uma frase de fechamento pessoal.
5. Escolher uma pausa de um minuto.

Mensagem final:

> Você registrou o que precisava. Nem tudo precisa continuar ocupando sua mente agora.

---

## 10. Jogos interativos

### 10.1. Diretrizes gerais

Todos os jogos devem:

- Durar entre 1 e 5 minutos.
- Não ter ranking público.
- Não ter pontuação pública.
- Não usar contagem regressiva estressante.
- Não punir o usuário por errar.
- Poder ser utilizados por teclado.
- Possuir descrições compatíveis com leitores de tela.
- Não depender exclusivamente de cor.
- Permitir desligar sons e animações.
- Ter objetivo de atenção, presença, organização ou respiração.
- Funcionar bem em celular.

### 10.2. Jogo 1 — Rio do Fôlego

**Objetivo:** guiar uma prática respiratória por meio de movimento lento de água.

**Mecânica:**

- Um rio ou onda se move suavemente.
- A instrução “Inspire” acompanha a expansão.
- A instrução “Expire” acompanha o recuo.
- Permitir ciclos de 1, 2, 3 e 5 minutos.
- Permitir selecionar padrões respiratórios.
- Exibir modo texto sem animação.
- Oferecer som de água opcional, sempre desligado por padrão.

### 10.3. Jogo 2 — Cinco Sentidos

**Objetivo:** aplicar a técnica de grounding 5-4-3-2-1.

**Fluxo:**

1. Identificar cinco coisas que pode ver.
2. Identificar quatro coisas que pode tocar.
3. Perceber três coisas que pode ouvir.
4. Identificar duas coisas que pode cheirar.
5. Notar uma coisa que pode saborear ou pela qual pode agradecer naquele instante.

**Requisitos:**

- Permitir pular etapas.
- Oferecer linguagem alternativa para experiências sensoriais diversas.
- Exibir um cartão de instrução por vez.
- Não obrigar o usuário a preencher respostas.
- Possibilitar modo totalmente privado e sem armazenamento.

### 10.4. Jogo 3 — Organize as Nuvens

**Objetivo:** representar pensamentos e tarefas como cartões que podem ser organizados sem pressão.

**Mecânica:**

- Exibir cartões com pensamentos exemplificativos.
- Permitir arrastar ou usar comandos de teclado para movê-los.
- Categorias: Agora, Depois, Delegar e Deixar ir.
- Ao fim, mostrar a mensagem:

> Organizar não é dar conta de tudo. É decidir o próximo passo.

**Exemplos de cartões:**

- Responder a uma mensagem.
- Preparar a reunião.
- Beber água.
- Resolver tudo hoje.
- Prazo da semana.
- Perguntar a alguém.
- Fazer uma pausa.
- Lembrar de uma pendência.

---

## 11. Mapa Desacelera(AÇÃO)

### 11.1. Nome

# Mapa Desacelera(AÇÃO)

### 11.2. Subtítulo

> Encontre tempo, natureza, cultura e respiro perto de você.

### 11.3. Objetivo

Permitir que usuários encontrem locais, experiências e recursos que favoreçam pausas breves ou atividades de bem-estar em Manaus, Boa Vista e municípios do interior do Amazonas.

### 11.4. Camadas do mapa

- Manaus.
- Boa Vista.
- Interior do Amazonas.
- Pontos institucionais do TRT11.
- Experiências digitais disponíveis em toda a jurisdição.

### 11.5. Categorias

- Natureza e caminhada.
- Cultura e leitura.
- Movimento.
- Pausa e convivência.
- Bem-estar institucional.
- Acessibilidade.
- Experiências digitais.

### 11.6. Filtros

- Cidade ou município.
- Perto de mim.
- Ao ar livre.
- Até 15 minutos.
- Gratuito.
- Acessível.
- Bom para caminhar.
- Bom para leitura.
- Bom para ir sozinho(a).
- Bom para uma pausa de almoço.
- Espaço institucional do TRT11.
- Evento temporário.
- Disponível agora.

### 11.7. Dados demonstrativos do MVP

Criar, no mínimo:

- Dez pontos em Manaus.
- Cinco pontos em Boa Vista.
- Oito pontos distribuídos por municípios do interior do Amazonas.
- Três pontos institucionais ligados ao TRT11.
- Cinco experiências digitais.

**Regra obrigatória:** todo dado fictício deve conter a propriedade `isDemo: true` e aviso visual:

> Informações demonstrativas para prototipação. Confirme horário, acesso e condições antes da visita.

Não inventar endereços, horários, políticas ou informações oficiais. Enquanto não houver curadoria institucional, usar dados genéricos ou claramente demonstrativos.

### 11.8. Página de detalhe de ponto

Exibir:

- Nome.
- Categoria.
- Imagem ou ilustração.
- Município.
- Endereço ou localização demonstrativa.
- Mapa.
- Tags.
- Tempo sugerido de permanência.
- Motivo pelo qual o ponto favorece desaceleração.
- Informações de acessibilidade, quando disponíveis.
- Avisos de segurança e atualização.
- Botão **Traçar rota**.
- Botão **Salvar**.
- Botão **Sugerir atualização**.

### 11.9. Sugestão de ponto

Criar formulário com:

- Nome do local.
- Município.
- Categoria.
- Localização.
- Descrição.
- Informações de acessibilidade.
- Foto opcional.
- E-mail de contato, se necessário.
- Consentimento para tratamento dos dados.

No MVP, o formulário pode simular envio e exibir confirmação, sem transmissão real de dados.

---

## 12. Conteúdos editoriais

### 12.1. Tipos de conteúdo

- Texto curto.
- Artigo.
- Card.
- Carrossel.
- Vídeo.
- Áudio.
- Podcast.
- Checklist.
- Quiz.
- Prática guiada.
- Evento.
- Ponto do mapa.

### 12.2. Editorias

- Respirar.
- Mente organizada.
- Corpo presente.
- Trabalho sustentável.
- Território e respiro.
- Convivência.
- Histórias de desaceleração.
- Biblioteca.

### 12.3. Página de listagem

Permitir:

- Busca por palavra.
- Filtro por formato.
- Filtro por editoria.
- Filtro por duração.
- Filtro por necessidade.
- Ordenação por mais recente, mais curto e mais salvo.
- Cards responsivos.
- Paginação ou carregamento progressivo acessível.

### 12.4. Conteúdos iniciais sugeridos

- Como fazer uma pausa de três minutos sem sair da sua mesa.
- O que é *brain dump* e como ele ajuda a reduzir a sobrecarga mental.
- Cinco passos para encerrar o expediente com mais clareza.
- Mindfulness no trabalho: o que é e o que não é.
- Grounding: uma técnica para retornar ao presente.
- Como reduzir fadiga visual durante o dia.
- Alongamento breve para ombros, pescoço e punhos.
- Quando procurar apoio profissional.
- Lugares para uma pausa breve em Manaus.
- Pontos de desaceleração em Boa Vista.
- Reuniões que terminam no horário.
- A diferença entre descansar, evitar e se recuperar.

### 12.5. Página de detalhe de conteúdo

Incluir:

- Título.
- Subtítulo.
- Autor ou área responsável.
- Data.
- Tempo de leitura, duração de vídeo ou duração de áudio.
- Capa.
- Corpo do conteúdo.
- Recursos de acessibilidade.
- Compartilhar.
- Salvar.
- Conteúdos relacionados.
- Avisos de saúde, quando pertinentes.

---

## 13. Sala de Bem-Estar

### 13.1. Nome

# Sala de Bem-Estar

### 13.2. Subtítulo

> Reserve um tempo e um espaço para você.

### 13.3. Objetivo

Permitir o agendamento de uso da Sala de Bem-Estar do TRT11.

### 13.4. Aviso obrigatório

> A Sala de Bem-Estar é um espaço de pausa e autocuidado. Ela não substitui atendimento médico, psicológico, de emergência ou os canais institucionais adequados.

### 13.5. Fluxo de agendamento

1. Escolher unidade ou localização.
2. Escolher data.
3. Visualizar horários disponíveis.
4. Escolher horário.
5. Escolher duração.
6. Escolher modalidade de uso.
7. Ler regras.
8. Confirmar reserva.
9. Receber confirmação visual.
10. Visualizar em **Minhas reservas**.

### 13.6. Modalidades de uso

- Pausa individual silenciosa.
- Meditação individual.
- Descanso breve.
- Respiração ou relaxamento.
- Alongamento leve.
- Atividade coletiva orientada, quando disponível.

### 13.7. Regras visíveis

- Respeitar o horário reservado.
- Manter ambiente compatível com a modalidade escolhida.
- Usar fones quando necessário.
- Liberar a vaga em caso de desistência.
- Não utilizar o ambiente para reuniões de trabalho.
- Observar regras de convivência e acessibilidade.
- Procurar os serviços adequados em caso de necessidade de suporte em saúde.

### 13.8. MVP de agendamento

Implementar interface completa com dados demonstrativos:

- Calendário mensal e semanal.
- Horários disponíveis.
- Seleção de duração.
- Formulário de reserva.
- Página de confirmação.
- Minhas reservas.
- Cancelamento simulado.
- Lista de espera simulada.
- Painel básico com ocupação demonstrativa.

Todos os dados devem ser marcados como `isDemo: true`.

### 13.9. Integrações futuras

Preparar adaptadores ou interfaces de serviço para integração com:

- SSO institucional.
- Outlook ou calendário corporativo.
- E-mail institucional.
- Sistema interno de reserva de ambientes.
- QR Code para confirmação de presença.
- Painel administrativo.

---

## 14. Agenda

### 14.1. Objetivo

Centralizar eventos, práticas coletivas, oficinas, rodas de conversa e conteúdos ao vivo.

### 14.2. Visualizações

- Lista.
- Calendário mensal.
- Filtros por modalidade.
- Filtros por cidade.
- Filtros por público.
- Filtros por formato presencial, remoto ou híbrido.

### 14.3. Tipos de evento

- Pausa guiada.
- Oficina.
- Roda de conversa.
- Palestra.
- Caminhada.
- Meditação coletiva.
- Atividade da Sala de Bem-Estar.
- Campanha institucional.

### 14.4. Página do evento

- Título.
- Data e horário.
- Duração.
- Formato.
- Local ou link.
- Descrição.
- Público.
- Acessibilidade.
- Capacidade.
- Botão de inscrição.
- Botão de adicionar ao calendário.
- Conteúdos relacionados.

---

## 15. Área pessoal

### 15.1. Regra geral

A navegação principal deve funcionar sem login.

Login deve ser solicitado somente quando necessário para:

- Agendar Sala de Bem-Estar.
- Ver reservas.
- Salvar favoritos na nuvem.
- Configurar preferências persistentes.
- Participar de atividades com inscrição restrita.
- Salvar *brain dump* na área pessoal.

### 15.2. Painel

Criar as seguintes áreas:

- Meu ritmo.
- Práticas favoritas.
- Conteúdos salvos.
- Minhas reservas.
- Meus eventos.
- Preferências.
- Dados e privacidade.

### 15.3. Linguagem

Não usar contadores de dias consecutivos, medalhas compulsivas, metas rígidas ou mensagens de culpa.

Preferir mensagens como:

- Você pode retomar quando quiser.
- Sua pausa continua disponível.
- Escolha o que faz sentido para este momento.
- Um minuto também conta como cuidado.

---

## 16. Direção visual

### 16.1. Princípios

- Serenidade.
- Leveza.
- Legibilidade.
- Espaço em branco.
- Baixa carga cognitiva.
- Institucionalidade contemporânea.
- Referências territoriais abstratas.
- Profundidade visual sem excesso de elementos.
- Interações discretas.
- Design inclusivo.

### 16.2. Paleta inicial

Criar tokens de design com base nas seguintes cores:

```txt
--color-primary: #0F3557;      // Azul profundo institucional
--color-primary-dark: #09263F;
--color-primary-light: #DCEAF5;

--color-river: #2D7A72;        // Verde rio
--color-forest: #315A45;       // Verde floresta
--color-moss-light: #DCE9D8;

--color-sand: #F7F2E8;         // Fundo quente
--color-cream: #FCFAF5;
--color-terra: #B9654D;        // Terracota moderada
--color-gold: #D8A742;         // Dourado discreto

--color-text: #1F2933;         // Grafite
--color-text-muted: #52606D;
--color-border: #D7DDD9;

--color-success: #2D7A72;
--color-warning: #B7791F;
--color-error: #B42318;
--color-info: #2B6CB0;
```

Garantir contraste compatível com WCAG 2.2 AA.

### 16.3. Tipografia

Recomendações:

- Fonte principal: Inter, Source Sans 3, Noto Sans ou equivalente.
- Fonte editorial secundária: Lora, Source Serif 4, Literata ou equivalente.
- Fonte monoespaçada apenas quando estritamente necessária em exemplos técnicos.

Hierarquia sugerida:

- H1: 48 a 64 px no desktop; 36 a 44 px no mobile.
- H2: 32 a 42 px.
- H3: 24 a 30 px.
- Texto principal: 16 a 18 px.
- Texto auxiliar: mínimo de 14 px.
- Entrelinha confortável: 1.5 a 1.7.

### 16.4. Grid e espaçamento

Criar escala baseada em múltiplos de 4 ou 8:

```txt
4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 128
```

Usar espaço em branco de forma generosa. Evitar páginas densas, caixas excessivas e grades muito apertadas.

### 16.5. Ilustrações

Usar ilustrações vetoriais ou formas abstratas inspiradas em:

- Água.
- Ondas.
- Correnteza.
- Folhas.
- Luz.
- Caminhos.
- Respiração.
- Horizontes.
- Ciclos.

Evitar:

- Folhas tropicais gigantes genéricas.
- Araras, onças ou imagens turísticas meramente decorativas.
- Relógios quebrados.
- Cronômetros agressivos.
- Metáforas de batalha ou corrida.
- Personagens cartoon infantis.
- Fotos de banco com ambientes corporativos artificiais.

### 16.6. Fotografia

Quando houver fotografia:

- Priorizar diversidade real.
- Mostrar pessoas em momentos cotidianos e respeitosos.
- Evitar poses corporativas artificiais.
- Garantir consentimento e direitos de imagem.
- Usar imagens que preservem intimidade, dignidade e institucionalidade.

---

## 17. UX e microinterações

### 17.1. Princípios de UX

- Uma ação principal por bloco.
- Fluxos curtos.
- Linguagem orientada à ação.
- Não exigir cadastro para conteúdo público.
- Mostrar duração real das práticas.
- Explicar o que acontecerá antes de iniciar.
- Nunca iniciar som automaticamente.
- Nunca abrir pop-up interruptivo no carregamento.
- Evitar notificações pulsantes.
- Evitar rolagem horizontal.
- Oferecer retorno claro após cada ação.
- Criar estados vazios úteis e acolhedores.
- Priorizar uso em celular, sem comprometer desktop.

### 17.2. Microinterações permitidas

- Círculo de respiração suave.
- Ondas discretas.
- Transições curtas, entre 150 e 250 ms.
- Feedback sereno de conclusão.
- Mudança suave de cor.
- Botões com estados de foco e *hover* perceptíveis.

### 17.3. Microinterações não permitidas

- Animações contínuas que distraiam.
- Elementos piscando.
- Contagens regressivas estressantes.
- Confetes.
- Gamificação compulsiva.
- Modal de captura de e-mail no primeiro acesso.
- Avisos repetitivos.
- Sons inesperados.

### 17.4. Estados vazios

**Sem favoritos:**

> Você ainda não salvou práticas. Quando encontrar algo que faça sentido, guarde aqui para voltar depois.

**Sem reservas:**

> Você não tem reservas futuras. Se quiser, escolha um horário para cuidar de você.

**Sem resultado de busca:**

> Não encontramos esse conteúdo. Tente outro termo ou explore uma prática rápida.

---

## 18. Acessibilidade

Cumprir WCAG 2.2 nível AA como requisito mínimo.

### 18.1. Requisitos obrigatórios

- Navegação completa por teclado.
- Foco visível.
- Ordem de foco lógica.
- *Skip link* para conteúdo principal.
- HTML semântico.
- Uso de ARIA apenas quando necessário.
- Contraste adequado.
- Texto alternativo para imagens informativas.
- Elementos decorativos ignorados por leitores de tela.
- Vídeos com legendas e transcrição.
- Áudios com transcrição.
- Jogos com alternativa não dependente de cor, áudio, arrasto ou movimento.
- Formulários com rótulos explícitos.
- Erros de formulário descritos de modo claro.
- Informação nunca transmitida apenas por cor.
- Respeito a `prefers-reduced-motion`.
- Botão global para reduzir animações.
- Controle de tamanho de fonte.
- Modo alto contraste.
- Modo escuro.
- Compatibilidade com zoom de 200%.
- Áreas clicáveis adequadas para toque.
- Linguagem simples e direta.

### 18.2. Menu de acessibilidade no cabeçalho

Criar menu com:

- Aumentar texto.
- Reduzir texto.
- Alto contraste.
- Modo escuro.
- Reduzir animações.
- Desligar sons.
- Ir para conteúdo principal.
- Link para página completa de acessibilidade.

---

## 19. Privacidade e segurança

### 19.1. Princípios

- Privacidade por padrão.
- Coleta mínima.
- Transparência.
- Consentimento claro.
- Controle do usuário.
- Separação entre dados de bem-estar e informações funcionais.
- Nenhum uso para avaliação de desempenho.
- Nenhum rastreamento invasivo.

### 19.2. Brain dump

- Não salvar por padrão.
- Nunca enviar textos para IA, APIs externas, logs ou analytics.
- Não analisar sentimentos.
- Não criar perfis individuais.
- Não usar conteúdo para métricas de desempenho.
- Permitir apagar dados locais e dados vinculados a conta.
- Explicar a diferença entre armazenamento local e armazenamento em conta.

### 19.3. Analítica

No MVP, implementar somente telemetria mínima e anonimizada, quando aprovada:

- Páginas visualizadas.
- Práticas iniciadas e concluídas de forma agregada.
- Duração média agregada.
- Termos de busca agregados.
- Uso de filtros.
- Uso dos controles de acessibilidade.

Nunca registrar:

- Conteúdo do *brain dump*.
- Dados sensíveis.
- Dados de saúde individualizados.
- Identificadores pessoais em relatórios públicos.

---

## 20. Stack recomendada

### 20.1. Tecnologias preferenciais

- Next.js com App Router.
- TypeScript.
- React.
- Tailwind CSS ou CSS Modules com design tokens.
- Componentes acessíveis: Radix UI, React Aria ou solução equivalente.
- Ícones: Lucide React.
- Animações leves: CSS e Framer Motion apenas quando necessário.
- Formulários: React Hook Form + Zod.
- Estado local: React Context, Zustand ou solução simples equivalente.
- Mapa: MapLibre GL ou Leaflet.
- Testes: Vitest ou Jest; Playwright para fluxos principais.
- Formatação e lint: ESLint + Prettier.
- Conteúdo inicial: arquivos locais tipados em JSON, YAML ou TypeScript.
- Persistência inicial do *brain dump*: localStorage ou IndexedDB, somente por opção explícita do usuário.
- Banco, autenticação e integrações reais: adaptadores preparados, sem credenciais no MVP.

### 20.2. Requisitos de performance

- Otimizar imagens.
- Carregamento tardio de conteúdos pesados.
- Evitar bibliotecas grandes sem justificativa.
- Garantir que a home seja útil mesmo se mapa ou animações não carregarem.
- Priorizar bom desempenho em dispositivos móveis e conexões limitadas.

Metas de Lighthouse:

| Métrica | Meta |
|---|---:|
| Performance | 90 ou mais |
| Acessibilidade | 95 ou mais |
| Boas práticas | 90 ou mais |
| SEO | 90 ou mais |

---

## 21. Estrutura de componentes

```txt
components/
  layout/
    Header
    Footer
    MobileNavigation
    AccessibilityMenu
    SearchOverlay

  ui/
    Button
    Card
    Badge
    Tag
    Modal
    Dialog
    Tabs
    Accordion
    Tooltip
    ProgressBar
    Timer
    EmptyState
    Skeleton
    Toast
    Breadcrumb

  practices/
    PracticeCard
    PracticeFilters
    PracticePlayer
    BreathingAnimation
    AudioControls
    PracticeCompletion

  brain-dump/
    BrainDumpEditor
    BrainDumpTimer
    BrainDumpPrompts
    BrainDumpOrganizer
    BrainDumpCategoryColumn
    ClosingRitual

  games/
    GameShell
    BreathingRiverGame
    FiveSensesGame
    CloudOrganizerGame

  map/
    SlowMap
    MapFilters
    MapPointCard
    MapPointDetail
    LocationPermission
    SuggestLocationForm

  content/
    ContentCard
    ContentFilters
    ArticleLayout
    RelatedContent
    MediaPlayer

  booking/
    BookingCalendar
    TimeSlotPicker
    BookingForm
    BookingConfirmation
    BookingRules
    MyBookings

  agenda/
    EventCard
    EventCalendar
    EventFilters
    EventDetail

  account/
    UserDashboard
    FavoriteList
    PreferencePanel
```

---

## 22. Modelo de dados inicial

Criar tipos TypeScript equivalentes aos seguintes:

```ts
type Practice = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  durationMinutes: number;
  durationLabel: string;
  category: string;
  needs: string[];
  contexts: string[];
  format: ("text" | "audio" | "animation" | "video")[];
  image?: string;
  audioUrl?: string;
  transcript?: string;
  steps: string[];
  isFeatured?: boolean;
};

type BrainDumpItem = {
  id: string;
  text: string;
  category: "now" | "plan" | "delegate" | "release" | "unclassified";
  createdAt: string;
};

type MapPoint = {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: "AM" | "RR";
  category: string[];
  description: string;
  whyItHelps: string;
  latitude: number;
  longitude: number;
  address?: string;
  accessibility?: string[];
  tags: string[];
  estimatedDuration?: string;
  image?: string;
  isInstitutional?: boolean;
  isDigital?: boolean;
  isDemo: boolean;
};

type ContentItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  type: "article" | "video" | "audio" | "card" | "checklist" | "quiz";
  category: string;
  durationLabel?: string;
  coverImage?: string;
  publishedAt: string;
  author?: string;
  tags: string[];
  isFeatured?: boolean;
};

type EventItem = {
  id: string;
  slug: string;
  title: string;
  description: string;
  startAt: string;
  endAt: string;
  format: "online" | "presential" | "hybrid";
  city?: string;
  location?: string;
  meetingUrl?: string;
  accessibility?: string[];
  capacity?: number;
  isDemo: boolean;
};

type BookingSlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  isAvailable: boolean;
  isDemo: boolean;
};

type Booking = {
  id: string;
  slotId: string;
  userId?: string;
  modality: string;
  status: "confirmed" | "cancelled" | "waitlist";
  createdAt: string;
  isDemo: boolean;
};
```

---

## 23. Linguagem e conteúdo

### 23.1. Tom de voz

Usar linguagem:

- Direta.
- Serena.
- Não prescritiva.
- Não paternalista.
- Sem promessas terapêuticas.
- Inclusiva.
- Clara.
- Humana.
- Institucional sem burocratês.

### 23.2. Formulações recomendadas

- Você pode retomar quando quiser.
- Escolha o que faz sentido agora.
- Um minuto também pode ser uma pausa.
- Nem tudo precisa ser resolvido neste instante.
- Você registrou o que precisava.
- Faça no seu ritmo.
- Se precisar, procure apoio pelos canais adequados.

### 23.3. Formulações a evitar

- Basta respirar.
- Pense positivo.
- Dê conta de tudo.
- Seja mais produtivo.
- Você está atrasado.
- Você falhou.
- Mantenha sua sequência.
- Ganhe pontos.
- Supere seus limites.
- Esta prática substitui atendimento profissional.

---

## 24. Critérios de aceite

O projeto estará pronto para primeira demonstração quando:

1. Todas as rotas do MVP estiverem disponíveis.
2. A navegação funcionar em desktop e mobile.
3. A home oferecer acesso a pausa, *brain dump*, mapa e sala em até dois cliques.
4. Pelo menos seis práticas funcionais estiverem implementadas.
5. Pelo menos três jogos funcionais estiverem implementados.
6. O *brain dump* funcionar sem armazenamento obrigatório.
7. A organização de itens funcionar por mouse, toque e teclado.
8. O mapa exibir filtros, pontos demonstrativos e páginas de detalhe.
9. A Sala de Bem-Estar tiver fluxo de agendamento demonstrável.
10. A área de conteúdos permitir busca e filtros.
11. O site respeitar redução de movimento.
12. O site tiver modo escuro e alto contraste.
13. O site funcionar a partir de 360 px de largura.
14. Não houver dependência exclusiva de mouse para funcionalidades essenciais.
15. Não houver áudio automático.
16. Não houver dados sensíveis inseridos no repositório.
17. Não houver uso de APIs ou credenciais reais sem configuração de ambiente.
18. Houver testes automatizados para os fluxos principais.
19. Houver README com instruções de execução.
20. Houver documentação de decisões técnicas e limitações do protótipo.

---

## 25. Decisões institucionais pendentes

Os itens abaixo dependem de validação institucional e não devem ser inventados pela IA durante o desenvolvimento:

| Tema | Decisão necessária |
|---|---|
| Marca | Uso de logomarca oficial, manual de marca e cores institucionais do TRT11 |
| Sala de Bem-Estar | Localização, capacidade, regras, modalidades, horários e responsável |
| Autenticação | SSO, login institucional, permissões e perfis de usuário |
| Agenda | Fonte oficial de eventos e modelo de inscrição |
| Mapa | Curadoria, fontes de dados, critérios de publicação e atualização |
| Dados pessoais | Política de privacidade, prazo de retenção e controlador de dados |
| Conteúdo clínico | Revisão por profissionais de saúde e protocolos de encaminhamento |
| Acessibilidade | Requisitos adicionais, Libras e validação com usuários |
| Hospedagem | Ambiente, domínio, CI/CD, monitoramento, backup e governança técnica |
| Analytics | Ferramenta aprovada, dados permitidos e regras de anonimização |
| Agenda corporativa | Outlook, Exchange, Microsoft 365 ou solução adotada pelo TRT11 |

---

## 26. Entregáveis

Entregar:

- Código-fonte completo.
- `README.md`.
- `CLAUDE.md`.
- Este documento `PRD.md`.
- Arquivo de design tokens.
- Dados mockados tipados.
- Componentes reutilizáveis.
- Páginas responsivas.
- Testes básicos.
- Instruções de execução local.
- Instruções de build.
- Arquivo `.env.example`.
- Documentação de integrações futuras.
- Relatório inicial de acessibilidade.
- Lista de itens que dependem de validação institucional.

---

# Instruções operacionais para Claude Code

## 27. Arquivo `CLAUDE.md`

Criar um arquivo `CLAUDE.md` na raiz do repositório com o seguinte conteúdo:

```md
# CLAUDE.md — Desacelera(AÇÃO)

## Contexto do projeto

Este repositório implementa o portal Desacelera(AÇÃO), uma plataforma digital de bem-estar e pausas conscientes do TRT11.

O projeto deve equilibrar:

- Utilidade imediata.
- Design sereno.
- Acessibilidade robusta.
- Privacidade.
- Institucionalidade.
- Baixa carga cognitiva.
- Boa performance em mobile.
- Evolução modular.

## Regra principal

Não criar uma landing page genérica de bem-estar.

O produto é um portal funcional com práticas guiadas, brain dump, jogos, mapa, conteúdos, agenda e agendamento da Sala de Bem-Estar.

## Tecnologia

- Next.js.
- TypeScript.
- React.
- Tailwind CSS ou CSS Modules com tokens.
- Componentes acessíveis.
- Dados mockados tipados no MVP.
- Sem dependência de APIs externas obrigatórias.
- Sem credenciais reais no repositório.

## Regras de design

- Priorizar espaço em branco.
- Usar azul profundo, verde rio, verde floresta, areia, terracota e dourado discreto.
- Nunca iniciar áudio automaticamente.
- Nunca depender de animação para explicar uma prática.
- Respeitar `prefers-reduced-motion`.
- Garantir contraste AA.
- Evitar estetização turística óbvia da Amazônia.
- Não usar gamificação de pressão, ranking, streaks ou punições.
- Não usar carrosséis automáticos.
- Não usar pop-ups invasivos.
- Não usar linguagem de culpa ou produtividade tóxica.

## Acessibilidade

Tratar WCAG 2.2 AA como requisito mínimo, não como melhoria posterior.

Antes de concluir qualquer tela, verificar:

- Navegação por teclado.
- Estados de foco.
- Hierarquia semântica.
- Contraste.
- Rótulos de formulário.
- Alternativa para drag and drop.
- Alternativa para conteúdo audiovisual.
- Alternativa para animação.
- Compatibilidade em mobile.
- Compatibilidade com zoom.

## Privacidade

Brain dump é conteúdo pessoal.

- Não salvar por padrão.
- Nunca enviar o texto para IA, APIs externas, logs ou analytics.
- Não analisar sentimentos.
- Não criar perfis individuais.
- Não utilizar para métricas de desempenho.
- Deixar o usuário apagar seus dados.

## Dados demo

Todo dado fictício deve ser claramente identificado:

```ts
isDemo: true
```

A interface deve informar quando dados de mapa, agenda ou sala são demonstrativos.

Não inventar informações oficiais de locais, endereços, unidades, horários ou serviços institucionais.

## Forma de trabalho

Antes de implementar mudanças grandes:

1. Ler PRD.md.
2. Resumir a alteração proposta.
3. Indicar arquivos a criar ou alterar.
4. Implementar por partes.
5. Executar lint, typecheck e testes.
6. Verificar responsividade.
7. Verificar acessibilidade.
8. Atualizar README quando necessário.

## Qualidade de código

- Preferir componentes pequenos e reutilizáveis.
- Tipar dados e props.
- Evitar `any`.
- Não duplicar lógica.
- Nomear variáveis e funções em inglês; textos de interface em português do Brasil.
- Separar dados, componentes, hooks e utilitários.
- Criar testes para comportamentos críticos.
- Não introduzir dependências pesadas sem justificativa.
- Nunca expor segredos ou chaves.
```

---

## 28. Prompt inicial para Claude Code

Após salvar este documento como `PRD.md` e criar o arquivo `CLAUDE.md`, utilizar o prompt abaixo:

```txt
Leia integralmente os arquivos PRD.md e CLAUDE.md antes de alterar qualquer arquivo.

Quero iniciar a implementação do portal Desacelera(AÇÃO) do TRT11.

Nesta primeira etapa, não implemente integrações reais, autenticação institucional, APIs externas, banco de dados ou envio de e-mails. Use dados mockados tipados e deixe adaptadores preparados para integrações futuras.

Execute o trabalho em cinco fases:

1. Analise os requisitos e apresente um plano técnico conciso, incluindo:
   - stack proposta;
   - estrutura de diretórios;
   - rotas;
   - componentes reutilizáveis;
   - estratégia de dados mockados;
   - estratégia de acessibilidade;
   - riscos ou decisões que exigem validação institucional.

2. Crie a estrutura inicial do projeto:
   - Next.js com TypeScript;
   - sistema de design;
   - tokens de cor, espaçamento, tipografia e sombras;
   - layout global;
   - cabeçalho;
   - rodapé;
   - navegação mobile;
   - menu de acessibilidade;
   - modo escuro;
   - estrutura de dados tipados;
   - README com instruções de execução.

3. Implemente as páginas principais em ordem:
   - Home;
   - Pausar agora;
   - Descarregar a mente;
   - Jogar e focar;
   - Mapa;
   - Conteúdos;
   - Sala de Bem-Estar;
   - Agenda;
   - Sobre;
   - Acessibilidade;
   - Privacidade.

4. Implemente os recursos interativos do MVP:
   - respiração 4–6;
   - respiração quadrada;
   - pausa visual;
   - grounding 5-4-3-2-1;
   - brain dump sem salvamento obrigatório;
   - organização do brain dump em categorias;
   - Rio do Fôlego;
   - Cinco Sentidos;
   - Organize as Nuvens;
   - fluxo mockado de agendamento da Sala de Bem-Estar;
   - mapa com filtros e pontos demonstrativos.

5. Ao final:
   - rode lint;
   - rode typecheck;
   - rode testes;
   - corrija falhas;
   - faça verificação de responsividade;
   - faça auditoria básica de acessibilidade;
   - documente no README como executar, testar e expandir o projeto;
   - apresente um resumo dos arquivos criados e das decisões tomadas.

Não crie uma landing page genérica. Priorize uma experiência funcional, calma, acessível, institucional e mobile-first.
```

---

## 29. Prompts por etapa

### 29.1. Etapa 1 — Fundação visual

```txt
Implemente somente a fundação do portal Desacelera(AÇÃO).

Não implemente ainda jogos, mapas ou agendamento.

Entregue:
- layout global;
- design tokens;
- tipografia;
- cores;
- modo escuro;
- cabeçalho;
- menu mobile;
- rodapé;
- menu de acessibilidade;
- componentes Button, Card, Badge, Tag, Input, Select, Modal, EmptyState e Skeleton;
- home estática com conteúdo demonstrativo;
- páginas vazias estruturadas para as principais rotas;
- testes básicos de renderização;
- validação de acessibilidade dos componentes básicos.

A aparência deve ser calma, sofisticada, institucional e acessível. Não use visual de dashboard corporativo padrão nem ilustrações infantis.
```

### 29.2. Etapa 2 — Pausas e práticas

```txt
Implemente a área “Pausar agora”.

Inclua:
- filtros por tempo, necessidade e contexto;
- catálogo de práticas;
- página individual de prática;
- temporizador acessível;
- respiração 4–6;
- respiração quadrada;
- pausa visual;
- grounding 5-4-3-2-1;
- controles de reduzir movimento e desligar áudio;
- transcrições para conteúdos em áudio;
- estados de conclusão sem gamificação de pressão;
- testes de filtro, temporizador e navegação por teclado.

Verifique que todas as práticas podem ser feitas sem áudio e sem depender exclusivamente de animações.
```

### 29.3. Etapa 3 — Brain dump

```txt
Implemente “Descarregar a mente”.

Requisitos:
- editor limpo;
- temporizador de 2 e 5 minutos;
- modo de escrita livre;
- perguntas guiadas;
- organização em Agora, Planejar, Delegar ou consultar e Deixar ir;
- arrastar e soltar com alternativa completa por teclado;
- modo padrão sem salvar;
- opção explícita de salvar localmente;
- possibilidade de apagar todos os dados locais;
- ritual de encerramento;
- testes de privacidade e persistência local.

Não envie conteúdo a API, analytics ou qualquer serviço externo.
```

### 29.4. Etapa 4 — Jogos

```txt
Implemente os três jogos do MVP:

1. Rio do Fôlego.
2. Cinco Sentidos.
3. Organize as Nuvens.

Requisitos comuns:
- 100% utilizáveis por teclado;
- opção de reduzir movimento;
- áudio desligado por padrão;
- não usar ranking, pontos, streaks, vidas ou mensagens de falha;
- fornecer alternativa textual;
- layout mobile-first;
- testes dos fluxos principais.

O objetivo é atenção e desaceleração, não competição.
```

### 29.5. Etapa 5 — Mapa e Sala

```txt
Implemente o Mapa Desacelera(AÇÃO) e a Sala de Bem-Estar usando dados mockados explicitamente identificados como demonstração.

Mapa:
- pontos em Manaus, Boa Vista e interior do Amazonas;
- filtros;
- busca;
- página de detalhe;
- aviso de informações demonstrativas;
- formulário de sugestão mockado;
- arquitetura preparada para geolocalização futura.

Sala de Bem-Estar:
- calendário;
- escolha de horário;
- modalidades;
- regras;
- confirmação;
- minhas reservas;
- cancelamento mockado;
- lista de espera mockada;
- dados marcados como demo;
- arquitetura preparada para autenticação e calendário institucional futuros.

Não invente dados oficiais, horários, endereços ou políticas do TRT11.
```

---

## 30. Resultado esperado

Ao final, o Claude Code deve entregar um protótipo navegável de alta fidelidade, com aparência institucional, serena e contemporânea, que demonstre o Desacelera(AÇÃO) como produto digital completo — e não como um conjunto de páginas estáticas.

O primeiro protótipo deve permitir que uma pessoa:

1. Escolha uma pausa adequada.
2. Faça uma prática guiada.
3. Use o *brain dump* sem que seu conteúdo seja salvo involuntariamente.
4. Experimente um jogo de desaceleração.
5. Explore pontos demonstrativos no mapa.
6. Consulte conteúdos.
7. Simule o agendamento da Sala de Bem-Estar.
8. Ajuste preferências de acessibilidade.
9. Use o portal confortavelmente em celular ou computador.

---

## 31. Checklist final de revisão

Antes de considerar uma versão pronta, revisar:

### Produto

- [ ] O portal é útil em menos de dois cliques?
- [ ] As ações principais estão visíveis na home?
- [ ] É possível iniciar uma prática rapidamente?
- [ ] O site funciona sem login para o conteúdo essencial?
- [ ] O mapa e a Sala de Bem-Estar estão claramente identificados como demonstrativos quando necessário?

### Design

- [ ] A experiência parece calma sem ser lenta ou vazia?
- [ ] Há espaço em branco suficiente?
- [ ] O site evita estética de dashboard corporativo?
- [ ] O site evita estética infantil ou terapêutica genérica?
- [ ] Animações são sutis e podem ser desativadas?

### Acessibilidade

- [ ] Todas as telas podem ser navegadas por teclado?
- [ ] O foco está visível?
- [ ] Há contraste adequado?
- [ ] Áudios e vídeos possuem alternativa textual?
- [ ] Jogos possuem alternativas para cor, movimento, arraste e áudio?
- [ ] O site respeita redução de movimento?

### Privacidade

- [ ] O *brain dump* não salva por padrão?
- [ ] O conteúdo do *brain dump* não é enviado para serviços externos?
- [ ] Não há análise psicológica ou perfilamento?
- [ ] É possível apagar dados salvos?
- [ ] Dados demonstrativos estão marcados como `isDemo: true`?

### Qualidade técnica

- [ ] TypeScript sem erros?
- [ ] Lint sem erros?
- [ ] Testes principais aprovados?
- [ ] Responsividade validada?
- [ ] README atualizado?
- [ ] Sem credenciais ou dados reais no repositório?
