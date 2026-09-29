export type Tone = 'river' | 'forest' | 'primary' | 'terra';

export type BreathPattern = { inhale: number; hold?: number; exhale: number; holdOut?: number };

export type NeedId =
  | 'ansioso'
  | 'disperso'
  | 'cansado'
  | 'irritado'
  | 'sobrecarregado'
  | 'foco'
  | 'encerrar'
  | 'pausa';

export type ContextId = 'computador' | 'compartilhado' | 'sem-fones' | 'sentado' | 'movimentar' | 'silenciosa';

export type Practice = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  /** Durações oferecidas, em segundos. A primeira é a padrão. */
  durations: number[];
  durationLabel: string;
  category: string;
  needs: NeedId[];
  contexts: ContextId[];
  format: ('text' | 'audio' | 'animation' | 'video')[];
  icon: string;
  tone: Tone;
  breath?: BreathPattern;
  transcript: string;
  steps: string[];
  isFeatured?: boolean;
};

export type BrainDumpCategory = 'now' | 'plan' | 'delegate' | 'release' | 'unclassified';

export type BrainDumpItem = {
  id: string;
  text: string;
  category: BrainDumpCategory;
  createdAt: string;
};

export type MapCategory =
  | 'Natureza e caminhada'
  | 'Cultura e leitura'
  | 'Movimento'
  | 'Pausa e convivência'
  | 'Bem-estar institucional'
  | 'Acessibilidade'
  | 'Experiências digitais';

export type MapTag =
  | 'Ao ar livre'
  | 'Até 15 min'
  | 'Gratuito'
  | 'Acessível'
  | 'Bom para caminhar'
  | 'Bom para leitura'
  | 'Bom para ir sozinho(a)'
  | 'Bom para pausa de almoço'
  | 'Evento temporário'
  | 'Disponível agora';

export type MapLayer = 'manaus' | 'boa-vista' | 'interior' | 'institucional' | 'digital';

export type MapPoint = {
  id: string;
  slug: string;
  name: string;
  city: string;
  state: 'AM' | 'RR';
  layer: MapLayer;
  category: MapCategory[];
  description: string;
  whyItHelps: string;
  latitude: number;
  longitude: number;
  address?: string;
  accessibility?: string[];
  tags: MapTag[];
  estimatedDuration?: string;
  icon: string;
  tone: Tone;
  isInstitutional?: boolean;
  isDigital?: boolean;
  /** Rota interna da experiência digital, quando houver. */
  href?: string;
  isDemo: boolean;
};

export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'quote'; text: string };

export type QuizQuestion = { statement: string; answer: boolean; feedback: string };

export type Editoria =
  | 'Respirar'
  | 'Mente organizada'
  | 'Corpo presente'
  | 'Trabalho sustentável'
  | 'Território e respiro'
  | 'Convivência'
  | 'Histórias de desaceleração'
  | 'Biblioteca';

export type ContentItem = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  body: ContentBlock[];
  type: 'article' | 'video' | 'audio' | 'card' | 'checklist' | 'quiz';
  category: Editoria;
  durationLabel: string;
  durationMinutes: number;
  publishedAt: string;
  author: string;
  tags: string[];
  needs: NeedId[];
  tone: Tone;
  sun: number;
  isFeatured?: boolean;
  health?: boolean;
  checklist?: string[];
  quiz?: QuizQuestion[];
  transcript?: string;
  relatedPractice?: string;
  relatedPoints?: string[];
};

export type EventKind =
  | 'Pausa guiada'
  | 'Oficina'
  | 'Roda de conversa'
  | 'Palestra'
  | 'Caminhada'
  | 'Meditação coletiva'
  | 'Atividade da Sala de Bem-Estar'
  | 'Campanha institucional';

export type EventItem = {
  id: string;
  slug: string;
  title: string;
  kind: EventKind;
  description: string;
  startAt: string;
  endAt: string;
  format: 'online' | 'presential' | 'hybrid';
  city?: string;
  location?: string;
  meetingUrl?: string;
  audience: string;
  accessibility?: string[];
  capacity?: number;
  isDemo: boolean;
};

export type BookingSlot = {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  isAvailable: boolean;
  isDemo: boolean;
};

export type Booking = {
  id: string;
  slotId: string;
  userId?: string;
  modality: string;
  location: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'confirmed' | 'cancelled' | 'waitlist';
  createdAt: string;
  isDemo: boolean;
};
