import Link from 'next/link';
import { Icon } from '@/components/ui/Icon';
import { Wordmark } from '@/components/ui/primitives';

const LINKS: [string, string][] = [
  ['Sobre o Desacelera(AÇÃO)', '/sobre'],
  ['Acessibilidade', '/acessibilidade'],
  ['Privacidade', '/privacidade'],
  ['Contato', '/contato'],
];

export function SiteFooter() {
  return (
    <footer className="dz-footer">
      <div className="dz-footer-inner">
        <div className="dz-footer-brand">
          <Wordmark />
          <p className="dz-footer-sign">Seu tempo também importa.</p>
          <p className="dz-caption">Um espaço digital do Tribunal Regional do Trabalho da 11ª Região — Amazonas e Roraima.</p>
        </div>
        <nav aria-label="Institucional" className="dz-footer-nav">
          <ul>
            {LINKS.map(([label, href]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="dz-footer-note">
          <Icon name="heart" size={16} /> Os conteúdos deste portal não substituem atendimento médico, psicológico ou de emergência. Se precisar, procure apoio pelos canais adequados.
        </p>
      </div>
      <p className="dz-footer-big" aria-hidden="true">
        Desacelera(AÇÃO)
      </p>
    </footer>
  );
}
