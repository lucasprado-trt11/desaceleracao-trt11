'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { isTabRoot } from '@/lib/appTabs';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Button, Wordmark } from '@/components/ui/primitives';
import { AccessibilityMenu } from './AccessibilityMenu';

export const NAV: [string, string][] = [
  ['Início', '/'],
  ['Pausar agora', '/pausar-agora'],
  ['Descarregar a mente', '/descarregar-a-mente'],
  ['Jogar e focar', '/jogar-e-focar'],
  ['Mapa', '/mapa'],
  ['Práticas gratuitas', '/praticas-gratuitas'],
  ['Conteúdos', '/conteudos'],
  ['Sala de Bem-Estar', '/sala-de-bem-estar'],
  ['Agenda', '/agenda'],
  ['Sobre', '/sobre'],
];

function isCurrent(href: string, path: string) {
  return href === '/' ? path === '/' : path === href || path.startsWith(`${href}/`);
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [q, setQ] = useState('');

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const term = q.trim();
    onClose();
    router.push(term ? `/buscar?q=${encodeURIComponent(term)}` : '/buscar');
  };

  return (
    <dialog ref={ref} className="dz-search" aria-label="Buscar no portal" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <form onSubmit={submit} className="dz-search-form" role="search">
        <label htmlFor="busca-global" className="dz-label">
          Buscar práticas, conteúdos, lugares e eventos
        </label>
        <div className="dz-search-row">
          <input id="busca-global" type="search" className="dz-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ex.: respiração, encerrar o expediente" autoComplete="off" />
          <Button variant="primary" type="submit" icon="search">
            Buscar
          </Button>
          <button type="button" className="dz-iconbtn" aria-label="Fechar busca" onClick={onClose}>
            <Icon name="x" size={20} />
          </button>
        </div>
      </form>
    </dialog>
  );
}

export function SiteHeader() {
  const path = usePathname() ?? '/';
  const [open, setOpen] = useState(false);
  const [a11y, setA11y] = useState(false);
  const [search, setSearch] = useState(false);
  const a11yBtn = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  const [lastPath, setLastPath] = useState(path);
  if (lastPath !== path) {
    // Fecha menus ao navegar (ajuste de estado durante a renderização).
    setLastPath(path);
    setOpen(false);
    setA11y(false);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (a11y) {
          setA11y(false);
          a11yBtn.current?.focus();
        }
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [a11y]);

  return (
    <header className="dz-header">
      <a href="#conteudo" className="dz-skip">
        Pular para o conteúdo
      </a>
      <div className="dz-header-bar">
        {isTabRoot(path) ? null : (
          <button type="button" className="dz-iconbtn app-back" aria-label="Voltar" onClick={() => router.back()}>
            <Icon name="chevron-left" size={24} />
          </button>
        )}
        <Link href={"/"} className="dz-header-brand" aria-label="Desacelera(AÇÃO), início">
          <Wordmark showOrg />
        </Link>
        <p className="header-tag">Pausas de 30 segundos a 15 minutos. Nada é cobrado, nada é medido.</p>
        <div className="dz-header-tools">
          <button type="button" className="dz-iconbtn dz-hide-xs" aria-label="Buscar" onClick={() => setSearch(true)}>
            <Icon name="search" size={20} />
          </button>
          <button ref={a11yBtn} type="button" className="dz-iconbtn" aria-label="Acessibilidade" aria-expanded={a11y} aria-haspopup="dialog" onClick={() => setA11y(!a11y)}>
            <Icon name="accessibility" size={20} />
          </button>
          <Link href="/minha-area" className="dz-iconbtn dz-hide-narrow" aria-label="Minha área">
            <Icon name="user" size={20} />
          </Link>
          <Link href="/sala-de-bem-estar/agendar" className="header-cta">
            Agendar sala
          </Link>
          <button type="button" className="menu-trigger" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="nav-principal" onClick={() => setOpen(!open)}>
            <span>{open ? 'Fechar' : 'Menu'}</span>
            <Icon name={open ? 'x' : 'menu'} size={20} />
          </button>
        </div>
      </div>
      <nav id="nav-principal" className={`dz-nav${open ? ' dz-nav-open' : ''}`} aria-label="Principal" aria-hidden={!open}>
        <div className="menu-top">
          <span className="menu-label">Menu</span>
          <button type="button" className="menu-close" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
            Fechar <Icon name="x" size={20} />
          </button>
        </div>
        <ul>
          {NAV.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="dz-nav-link" aria-current={isCurrent(href, path) ? 'page' : undefined}>
                {label}
              </Link>
            </li>
          ))}
          <li className="dz-nav-extra dz-nav-xs">
            <button type="button" className="dz-nav-link dz-nav-btn" onClick={() => { setOpen(false); setSearch(true); }}>
              Buscar
            </button>
          </li>
          <li className="dz-nav-extra dz-nav-xs">
            <button type="button" className="dz-nav-link dz-nav-btn" onClick={() => { setOpen(false); setA11y(true); }}>
              Acessibilidade
            </button>
          </li>
          <li className="dz-nav-extra">
            <Link href="/sala-de-bem-estar/agendar" className="dz-nav-link">
              Agendar sala
            </Link>
          </li>
          <li className="dz-nav-extra">
            <Link href="/minha-area" className="dz-nav-link">
              Minha área
            </Link>
          </li>
        </ul>
      </nav>
      {a11y ? (
        <div className="dz-header-pop">
          <AccessibilityMenu
            onClose={() => {
              setA11y(false);
              a11yBtn.current?.focus();
            }}
          />
        </div>
      ) : null}
      <SearchDialog open={search} onClose={() => setSearch(false)} />
    </header>
  );
}
