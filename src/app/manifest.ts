import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Desacelera(AÇÃO) — TRT11',
    short_name: 'Desacelera',
    description: 'Pausas, práticas guiadas, lugares e bem-estar. Seu tempo também importa.',
    lang: 'pt-BR',
    start_url: '/app',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#F7F2E8',
    theme_color: '#0F3557',
    categories: ['health', 'lifestyle'],
    icons: [
      { src: '/pwa-icon/192', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/pwa-icon/512', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/pwa-icon/512', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Pausar agora', url: '/pausar-agora' },
      { name: 'Descarregar a mente', url: '/descarregar-a-mente' },
      { name: 'Lugares', url: '/mapa' },
    ],
  };
}
