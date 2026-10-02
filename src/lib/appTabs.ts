export type AppTab = { id: 'inicio' | 'pausar' | 'mente' | 'lugares' | 'mais'; label: string; href: string; icon: string };

/** Abas da barra inferior do modo app (celular). */
export const APP_TABS: AppTab[] = [
  { id: 'inicio', label: 'Início', href: '/app', icon: 'home' },
  { id: 'pausar', label: 'Pausar', href: '/pausar-agora', icon: 'wind' },
  { id: 'mente', label: 'Mente', href: '/descarregar-a-mente', icon: 'brain' },
  { id: 'lugares', label: 'Lugares', href: '/mapa', icon: 'map-pin' },
  { id: 'mais', label: 'Mais', href: '/app/mais', icon: 'menu' },
];

const starts = (path: string, base: string) => path === base || path.startsWith(`${base}/`);

/** Qual aba está ativa para um caminho. Tudo que não é de uma aba cai em "Mais". */
export function tabFor(path: string): AppTab['id'] {
  if (path === '/app' || path === '/') return 'inicio';
  if (starts(path, '/pausar-agora') || starts(path, '/pausas-energizantes') || starts(path, '/jogar-e-focar')) return 'pausar';
  if (starts(path, '/descarregar-a-mente')) return 'mente';
  if (starts(path, '/mapa') || starts(path, '/praticas-gratuitas')) return 'lugares';
  return 'mais';
}

/** Páginas "raiz" das abas: nelas não aparece o botão de voltar. */
export const isTabRoot = (path: string) => ['/', '/app', '/pausar-agora', '/descarregar-a-mente', '/mapa', '/app/mais'].includes(path);

export function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return 'Bom dia';
  if (hour >= 12 && hour < 18) return 'Boa tarde';
  return 'Boa noite';
}
