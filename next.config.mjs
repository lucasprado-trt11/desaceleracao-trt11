/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Limita os trabalhadores da compilação: em máquinas com pouca memória livre, 15 em paralelo estouram o heap.
  experimental: { cpus: 3 },
};
export default nextConfig;
