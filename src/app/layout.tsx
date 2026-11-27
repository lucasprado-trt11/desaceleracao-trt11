import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { AppRegister } from '@/components/app/AppRegister';
import { FloatingCta } from '@/components/home/FloatingCta';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { withBase } from '@/lib/base';
import { PREFS_BOOT_SCRIPT, PreferencesProvider } from '@/lib/preferences';
import '@/styles/tokens.css';
import '@/styles/components.css';
import '@/styles/pages.css';
import '@/styles/grail.css';

export const metadata: Metadata = {
  title: { default: 'Desacelera(AÇÃO) · TRT11', template: '%s · Desacelera(AÇÃO)' },
  description: 'Portal de bem-estar digital do TRT11: pausas guiadas, descarregar a mente, jogos, mapa, conteúdos, agenda e Sala de Bem-Estar. Seu tempo também importa.',
  applicationName: 'Desacelera(AÇÃO)',
  appleWebApp: { capable: true, title: 'Desacelera', statusBarStyle: 'default' },
  icons: { icon: withBase('/pwa-icon/192.png'), apple: withBase('/pwa-icon/180.png') },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0B1F33',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFS_BOOT_SCRIPT }} />
      </head>
      <body>
        <PreferencesProvider>
          <SiteHeader />
          <main id="conteudo" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
          <FloatingCta />
          <AppRegister />
        </PreferencesProvider>
      </body>
    </html>
  );
}
