/** Prefixo do site quando publicado em subcaminho (GitHub Pages: /nome-do-repositorio). Vazio em dev e no servidor próprio. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefixa um caminho absoluto do site (arquivos de /public, service worker, ícones). */
export const withBase = (path: string) => `${BASE_PATH}${path}`;
