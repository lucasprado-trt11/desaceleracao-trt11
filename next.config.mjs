// Publicação no GitHub Pages: NEXT_EXPORT=1 gera o site estático em /out e NEXT_PUBLIC_BASE_PATH define o subcaminho
// (ex.: /desaceleracao-trt11). Sem essas variáveis o projeto roda normalmente em dev e em `next start`.
const exporting = process.env.NEXT_EXPORT === '1';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Limita os trabalhadores da compilação: em máquinas com pouca memória livre, 15 em paralelo estouram o heap.
  experimental: { cpus: 3 },
  ...(exporting ? { output: 'export', trailingSlash: true, images: { unoptimized: true } } : {}),
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};
export default nextConfig;
