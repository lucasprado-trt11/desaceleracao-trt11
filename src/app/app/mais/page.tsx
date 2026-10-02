import type { Metadata } from 'next';
import Link from 'next/link';
import { InstallApp } from '@/components/app/InstallApp';
import { AccessibilityMenu } from '@/components/layout/AccessibilityMenu';
import { Icon } from '@/components/ui/Icon';

export const metadata: Metadata = { title: 'Mais' };

const GROUPS: { title: string; items: { href: string; icon: string; label: string; hint: string }[] }[] = [
  {
    title: 'Explorar',
    items: [
      { href: '/conteudos', icon: 'book-open', label: 'Conteúdos', hint: 'Textos, áudios, checklists e quizzes' },
      { href: '/pausas-energizantes', icon: 'sparkle', label: 'Pausas energizantes', hint: 'Ideias para mexer o corpo e se conectar' },
      { href: '/jogar-e-focar', icon: 'puzzle', label: 'Jogar e focar', hint: 'Rio do Fôlego, Cinco Sentidos, Nuvens' },
      { href: '/praticas-gratuitas', icon: 'heart', label: 'Práticas gratuitas', hint: 'Programas e unidades do SUS' },
      { href: '/agenda', icon: 'calendar-days', label: 'Agenda', hint: 'Programas e ações públicas' },
    ],
  },
  {
    title: 'Sala de Bem-Estar',
    items: [
      { href: '/sala-de-bem-estar', icon: 'armchair', label: 'Sala de Bem-Estar', hint: 'Regras e modalidades' },
      { href: '/sala-de-bem-estar/agendar', icon: 'calendar-plus', label: 'Agendar sala', hint: 'Simulação' },
      { href: '/sala-de-bem-estar/minhas-reservas', icon: 'list-checks', label: 'Minhas reservas', hint: 'Consultar ou cancelar' },
    ],
  },
  {
    title: 'Você',
    items: [
      { href: '/minha-area', icon: 'user', label: 'Minha área', hint: 'Favoritos e preferências' },
      { href: '/buscar', icon: 'search', label: 'Buscar', hint: 'Práticas, lugares e conteúdos' },
      { href: '/privacidade', icon: 'lock', label: 'Privacidade', hint: 'Apague seus dados quando quiser' },
      { href: '/acessibilidade', icon: 'accessibility', label: 'Acessibilidade', hint: 'Recursos e atalhos' },
      { href: '/sobre', icon: 'info', label: 'Sobre', hint: 'O que é o Desacelera(AÇÃO)' },
      { href: '/contato', icon: 'mail', label: 'Contato', hint: 'Canal oficial' },
    ],
  },
];

export default function Mais() {
  return (
    <div className="app-home">
      <header className="app-hello">
        <h1 className="app-hello-title">Mais</h1>
      </header>
      {GROUPS.map((g) => (
        <section key={g.title} className="app-block" aria-labelledby={`g-${g.title}`}>
          <h2 id={`g-${g.title}`} className="app-h">{g.title}</h2>
          <ul className="app-menu">
            {g.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="app-row">
                  <span className="app-row-icon"><Icon name={i.icon} size={22} /></span>
                  <span className="app-row-text">
                    <span className="app-row-label">{i.label}</span>
                    <span className="app-row-hint">{i.hint}</span>
                  </span>
                  <Icon name="chevron-right" size={20} className="app-row-chev" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="app-block" aria-labelledby="g-conforto">
        <h2 id="g-conforto" className="app-h">Conforto</h2>
        <AccessibilityMenu />
      </section>
      <section className="app-block">
        <InstallApp />
      </section>
    </div>
  );
}
