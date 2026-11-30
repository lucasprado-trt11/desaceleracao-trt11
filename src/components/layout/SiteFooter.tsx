import Link from 'next/link';
import { Trt11Logo } from '@/components/ui/Trt11Logo';

const LINKS: [string, string][] = [
  ['Sobre', '/sobre'],
  ['Acessibilidade', '/acessibilidade'],
  ['Privacidade', '/privacidade'],
];

export function SiteFooter() {
  return (
    <footer className="dz-footer">
      <Trt11Logo variant="completa-escura" height={44} className="footer-logo" />
      <p className="footer-sign">Seu tempo também importa.</p>
      <nav aria-label="Institucional" className="footer-links">
        {LINKS.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
      <p className="footer-note">
        Um espaço digital do Tribunal Regional do Trabalho da 11ª Região. Os conteúdos não substituem atendimento médico, psicológico ou de emergência. Se precisar, procure apoio pelos canais adequados.
      </p>
    </footer>
  );
}
