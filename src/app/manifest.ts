import type { MetadataRoute } from 'next';
import { withBase } from '@/lib/base';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Desacelera(AÇÃO) — TRT11',
    short_name: 'Desacelera',
    description: 'Pausas, práticas guiadas, lugares e bem-estar. Seu tempo também importa.',
    lang: 'pt-BR',
    start_url: withBase('/app'),
    scope: withBase('/'),
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F7F2E8',
    theme_color: '#0F3557',
    categories: ['health', 'lifestyle'],
    icons: [
      { src: withBase('/pwa-icon/192.png'), sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: withBase('/pwa-icon/512.png'), sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: withBase('/pwa-icon/512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Pausar agora', url: withBase('/pausar-agora') },
      { name: 'Descarregar a mente', url: withBase('/descarregar-a-mente') },
      { name: 'Lugares', url: withBase('/mapa') },
    ],
  };
}
