import type { ContextId, NeedId, Practice } from './types';

export const NEEDS: { id: NeedId; label: string }[] = [
  { id: 'ansioso', label: 'Estou ansioso(a)' },
  { id: 'disperso', label: 'Estou disperso(a)' },
  { id: 'cansado', label: 'Estou cansado(a)' },
  { id: 'irritado', label: 'Estou irritado(a)' },
  { id: 'sobrecarregado', label: 'Estou sobrecarregado(a)' },
  { id: 'foco', label: 'Preciso de foco' },
  { id: 'encerrar', label: 'Preciso encerrar o expediente' },
  { id: 'pausa', label: 'Quero uma pausa' },
];

export const CONTEXTS: { id: ContextId; label: string }[] = [
  { id: 'computador', label: 'Estou no computador' },
  { id: 'compartilhado', label: 'Estou em ambiente compartilhado' },
  { id: 'sem-fones', label: 'Estou sem fones' },
  { id: 'sentado', label: 'Estou sentado(a)' },
  { id: 'movimentar', label: 'Posso me movimentar' },
  { id: 'silenciosa', label: 'Quero uma prática silenciosa' },
];

export const CONTEXT_SHORT: Record<ContextId, string> = {
  computador: 'No computador',
  compartilhado: 'Ambiente compartilhado',
  'sem-fones': 'Sem fones',
  sentado: 'Sentado(a)',
  movimentar: 'Posso me movimentar',
  silenciosa: 'Silenciosa',
};

export const DURATION_BUCKETS: { label: string; min: number; max: number }[] = [
  { label: '30 s', min: 0, max: 30 },
  { label: '1 min', min: 31, max: 60 },
  { label: '3 min', min: 61, max: 180 },
  { label: '5 min', min: 181, max: 300 },
  { label: '10 min', min: 301, max: 600 },
  { label: '15 min ou mais', min: 601, max: Infinity },
];

export const practices: Practice[] = [
  {
    id: 'p1',
    slug: 'respiracao-4-6',
    title: 'Respiração 4–6',
    shortDescription: 'Reduzir o ritmo da respiração e retomar a presença antes da próxima tarefa.',
    durations: [120, 60, 180],
    durationLabel: '2 min',
    category: 'Respirar',
    needs: ['ansioso', 'sobrecarregado', 'irritado', 'pausa'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'wind',
    tone: 'river',
    breath: { inhale: 4, exhale: 6 },
    steps: [
      'Apoie os pés no chão e solte os ombros.',
      'Inspire pelo nariz contando até quatro.',
      'Expire devagar, contando até seis.',
      'Repita no seu ritmo até o tempo terminar.',
    ],
    transcript:
      'Encontre uma posição confortável. Solte os ombros. Inspire contando um, dois, três, quatro. Agora expire devagar, um, dois, três, quatro, cinco, seis. Repita no seu ritmo. Se perder a conta, recomece sem pressa. Quando o tempo terminar, retome a atividade quando estiver pronto(a).',
    isFeatured: true,
  },
  {
    id: 'p2',
    slug: 'respiracao-quadrada',
    title: 'Respiração quadrada',
    shortDescription: 'Recuperar o foco com quatro tempos iguais: inspirar, segurar, expirar, segurar.',
    durations: [120, 60, 180],
    durationLabel: '1 a 3 min',
    category: 'Respirar',
    needs: ['foco', 'disperso', 'ansioso'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'square',
    tone: 'primary',
    breath: { inhale: 4, hold: 4, exhale: 4, holdOut: 4 },
    steps: [
      'Sente-se com a coluna confortável e as mãos livres.',
      'Inspire contando até quatro.',
      'Segure o ar por quatro tempos, sem forçar.',
      'Expire por quatro e faça uma pausa de quatro antes de inspirar de novo.',
    ],
    transcript:
      'Sente-se com a coluna confortável. Inspire, um, dois, três, quatro. Segure, um, dois, três, quatro. Expire, um, dois, três, quatro. Pause, um, dois, três, quatro. Se segurar o ar incomodar, encurte a pausa ou volte à respiração natural.',
    isFeatured: true,
  },
  {
    id: 'p3',
    slug: 'pausa-visual',
    title: 'Pausa visual',
    shortDescription: 'Descansar a visão após um tempo longo diante de telas.',
    durations: [60, 120],
    durationLabel: '1 min',
    category: 'Corpo presente',
    needs: ['cansado', 'foco', 'pausa'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation'],
    icon: 'eye',
    tone: 'primary',
    steps: [
      'Afaste os olhos da tela e olhe para algo distante, como uma janela ou o fim do corredor.',
      'Mantenha o olhar suave nesse ponto por alguns instantes.',
      'Pisque devagar, várias vezes, para umedecer os olhos.',
      'Feche os olhos por um momento, se puder, e depois volte à tela com calma.',
    ],
    transcript:
      'Afaste os olhos da tela. Escolha um ponto distante e deixe o olhar descansar nele. Pisque devagar algumas vezes. Se for confortável, feche os olhos por um instante. Quando abrir, volte à tela sem pressa.',
  },
  {
    id: 'p4',
    slug: 'alongamento-ombros-pescoco',
    title: 'Alongamento de ombros e pescoço',
    shortDescription: 'Aliviar a tensão que se acumula em ombros e pescoço ao longo do dia.',
    durations: [120, 180],
    durationLabel: '2 min',
    category: 'Corpo presente',
    needs: ['cansado', 'irritado', 'pausa'],
    contexts: ['computador', 'sentado', 'sem-fones', 'silenciosa'],
    format: ['text', 'animation'],
    icon: 'stretch-horizontal',
    tone: 'forest',
    steps: [
      'Sentado(a), eleve os ombros em direção às orelhas e solte-os devagar, duas vezes.',
      'Incline a cabeça suavemente para um lado, sem forçar, e respire. Troque de lado.',
      'Entrelace as mãos à frente, empurre as palmas para longe e arredonde as costas.',
      'Gire os punhos e abra e feche as mãos algumas vezes.',
    ],
    transcript:
      'Sentado ou sentada, eleve os ombros e solte. Incline a cabeça para um lado, sem forçar, e respire. Troque de lado. Entrelace as mãos à frente e estique os braços. Gire os punhos. Pare se sentir dor: alongar deve ser confortável.',
  },
  {
    id: 'p5',
    slug: 'grounding-5-4-3-2-1',
    title: 'Grounding 5-4-3-2-1',
    shortDescription: 'Voltar ao presente percebendo o que os sentidos oferecem agora.',
    durations: [180, 300],
    durationLabel: '3 a 5 min',
    category: 'Mente organizada',
    needs: ['ansioso', 'sobrecarregado', 'disperso'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'hand',
    tone: 'forest',
    steps: [
      'Perceba cinco coisas que você pode ver ao redor.',
      'Perceba quatro coisas que você pode tocar, como a roupa, a cadeira ou a mesa.',
      'Perceba três sons que você consegue ouvir, perto ou longe.',
      'Perceba dois cheiros, ou lembre-se de dois de que você gosta.',
      'Note uma coisa que você pode saborear ou pela qual pode agradecer neste instante.',
    ],
    transcript:
      'Olhe ao redor e perceba cinco coisas que consegue ver. Agora quatro coisas que pode tocar. Três sons. Dois cheiros, ou lembre de dois de que gosta. E uma coisa que pode saborear ou pela qual pode agradecer agora. Se algum sentido não estiver disponível para você, escolha outra forma de perceber o momento presente.',
    isFeatured: true,
  },
  {
    id: 'p6',
    slug: 'meditacao-de-chegada',
    title: 'Meditação de chegada',
    shortDescription: 'Fazer a transição para uma tarefa com presença, sem levar o que ficou para trás.',
    durations: [300],
    durationLabel: '5 min',
    category: 'Mente organizada',
    needs: ['foco', 'disperso', 'sobrecarregado'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'sunrise',
    tone: 'river',
    steps: [
      'Sente-se e apoie os pés no chão. Deixe o corpo pesar na cadeira.',
      'Acompanhe a respiração natural, sem mudar nada, por alguns ciclos.',
      'Quando a mente for para outro lugar, note isso e volte à respiração, sem cobrança.',
      'Escolha uma intenção simples para a próxima atividade, como “uma coisa de cada vez”.',
      'Abra os olhos devagar e comece pela menor próxima ação.',
    ],
    transcript:
      'Sente-se e sinta o apoio dos pés no chão. Acompanhe a respiração como ela está. Se a mente se distrair, apenas note e volte. Escolha uma intenção simples para a próxima atividade. Quando estiver pronto(a), abra os olhos devagar.',
  },
  {
    id: 'p7',
    slug: 'meditacao-de-encerramento',
    title: 'Meditação de encerramento',
    shortDescription: 'Separar o trabalho do descanso ao fim do expediente.',
    durations: [300, 600],
    durationLabel: '5 a 10 min',
    category: 'Trabalho sustentável',
    needs: ['encerrar', 'cansado', 'sobrecarregado'],
    contexts: ['sentado', 'sem-fones', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'sunset',
    tone: 'terra',
    steps: [
      'Feche as abas e os arquivos que não vai mais usar hoje.',
      'Respire fundo e note como o corpo está depois do dia.',
      'Lembre-se de uma coisa que foi feita e reconheça o esforço, sem comparar com o que faltou.',
      'Deixe anotado o que precisa ser retomado amanhã e permita-se largar o restante por hoje.',
      'Respire mais três vezes e diga a si mesmo(a): por hoje, é suficiente.',
    ],
    transcript:
      'Feche o que não vai mais usar hoje. Respire fundo e perceba o corpo. Lembre de algo que foi feito e reconheça o esforço. Anote o que precisa ser retomado amanhã. Respire mais três vezes. Por hoje, é suficiente.',
  },
  {
    id: 'p8',
    slug: 'caminhada-consciente',
    title: 'Caminhada consciente',
    shortDescription: 'Reconectar corpo e ambiente caminhando devagar, com atenção aos passos.',
    durations: [300, 600, 900],
    durationLabel: '5 a 15 min',
    category: 'Corpo presente',
    needs: ['cansado', 'irritado', 'pausa', 'disperso'],
    contexts: ['movimentar', 'sem-fones', 'silenciosa'],
    format: ['text', 'audio'],
    icon: 'footprints',
    tone: 'forest',
    steps: [
      'Escolha um trajeto seguro e sem pressa, dentro ou fora do prédio.',
      'Comece devagar e note o contato de cada pé com o chão.',
      'Deixe os braços soltos e o olhar levantado, atento ao que há em volta.',
      'Quando a mente correr, volte aos passos ou à respiração.',
      'Ao final, pare por um instante e note como o corpo está.',
    ],
    transcript:
      'Escolha um trajeto seguro. Caminhe devagar e sinta cada passo. Deixe os braços soltos. Note cores, sons e o ar. Quando a mente correr, volte aos passos. Ao terminar, pare um instante e perceba o corpo. Mantenha atenção ao ambiente e ao trânsito, se houver.',
  },
  {
    id: 'p9',
    slug: 'pausa-para-agua',
    title: 'Pausa para água',
    shortDescription: 'Criar uma interrupção saudável e breve no meio da tarefa.',
    durations: [60],
    durationLabel: '1 min',
    category: 'Trabalho sustentável',
    needs: ['pausa', 'cansado'],
    contexts: ['movimentar', 'sem-fones'],
    format: ['text', 'animation'],
    icon: 'droplet',
    tone: 'river',
    steps: [
      'Levante-se, se puder, e pegue um copo de água.',
      'Beba devagar, sentindo a temperatura e o gosto.',
      'Alongue as costas e olhe para longe da tela.',
      'Volte à atividade com um gesto simples: uma respiração e a primeira ação.',
    ],
    transcript:
      'Levante-se e pegue água. Beba devagar. Alongue as costas e olhe para longe. Respire uma vez e volte à atividade quando estiver pronto(a).',
  },
  {
    id: 'p10',
    slug: 'relaxar-mandibula-e-maos',
    title: 'Relaxar mandíbula e mãos',
    shortDescription: 'Soltar a tensão pontual antes de uma audiência ou reunião.',
    durations: [30],
    durationLabel: '30 s',
    category: 'Corpo presente',
    needs: ['irritado', 'ansioso', 'pausa'],
    contexts: ['computador', 'compartilhado', 'sem-fones', 'sentado', 'silenciosa'],
    format: ['text', 'animation'],
    icon: 'hand',
    tone: 'primary',
    steps: [
      'Deixe os dentes ligeiramente afastados e a língua solta na boca.',
      'Solte a mandíbula, como um bocejo sem som.',
      'Abra as mãos sobre as pernas, com os dedos soltos, e respire uma vez.',
    ],
    transcript:
      'Afaste levemente os dentes e solte a língua. Deixe a mandíbula pesar. Abra as mãos, solte os dedos e respire uma vez.',
  },
  {
    id: 'p11',
    slug: 'respiracao-4-7-8',
    title: 'Respiração 4-7-8',
    shortDescription: 'Um ritmo mais longo de expiração para desacelerar, indicado para o fim do dia ou antes de dormir.',
    durations: [120, 180, 300],
    durationLabel: '2 a 5 min',
    category: 'Respirar',
    needs: ['ansioso', 'encerrar', 'cansado', 'sobrecarregado'],
    contexts: ['sentado', 'sem-fones', 'silenciosa'],
    format: ['text', 'animation', 'audio'],
    icon: 'moon',
    tone: 'primary',
    breath: { inhale: 4, hold: 7, exhale: 8 },
    steps: [
      'Sente-se com a coluna apoiada e as mãos soltas no colo.',
      'Inspire pelo nariz contando até quatro.',
      'Segure o ar, sem forçar, contando até sete.',
      'Expire devagar contando até oito. Se segurar o ar incomodar, encurte a pausa.',
    ],
    transcript:
      'Sente-se com a coluna apoiada. Inspire contando um, dois, três, quatro. Segure, sem forçar, até sete. Expire devagar, contando até oito. Se sentir tontura ou desconforto, volte à respiração natural. Repita no seu ritmo até o tempo terminar.',
  },
];

export function getPractice(slug: string) {
  return practices.find((p) => p.slug === slug);
}

export type PracticeFilters = {
  duration?: string | null;
  needs?: NeedId[];
  contexts?: ContextId[];
  query?: string;
};

export const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export function filterPractices(list: Practice[], f: PracticeFilters): Practice[] {
  const bucket = DURATION_BUCKETS.find((b) => b.label === f.duration);
  return list.filter((p) => {
    if (bucket && !p.durations.some((d) => d >= bucket.min && d <= bucket.max)) return false;
    if (f.needs?.length && !f.needs.some((n) => p.needs.includes(n))) return false;
    if (f.contexts?.length && !f.contexts.every((c) => p.contexts.includes(c))) return false;
    if (f.query && !normalize(`${p.title} ${p.shortDescription} ${p.category}`).includes(normalize(f.query))) return false;
    return true;
  });
}

/** Prática do dia: rotação determinística entre as práticas de respiração em destaque. */
export function practiceOfTheDay(date = new Date()) {
  const featured = practices.filter((p) => p.isFeatured && p.breath);
  const day = Math.floor(date.getTime() / 86_400_000);
  return featured[day % featured.length];
}
