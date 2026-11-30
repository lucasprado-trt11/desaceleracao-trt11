import { withBase } from '@/lib/base';

/** Logomarca oficial do TRT11 (vetorial, extraída do arquivo "LOGO TRT11 - APLICAÇÕES"). */
const VARIANTS = {
  /** Símbolo + "TRT-11ª REGIÃO · Amazonas e Roraima", para fundos escuros (cabeçalho). */
  'horizontal-escuro': { file: 'trt11-horizontal-escuro.svg', w: 173.41, h: 42.5 },
  /** Símbolo + nome por extenso, para fundos escuros (rodapé). */
  'completa-escura': { file: 'trt11-completa-escura.svg', w: 216.6, h: 41.8 },
  /** Símbolo + nome por extenso, para fundos claros. */
  'completa-colorida': { file: 'trt11-completa-colorida.svg', w: 216.6, h: 41.8 },
  /** Símbolo + "TRT-11ª REGIÃO · Amazonas e Roraima", para fundos claros. */
  'horizontal-colorida': { file: 'trt11-horizontal-colorida.svg', w: 173.41, h: 42.5 },
} as const;

export type Trt11LogoVariant = keyof typeof VARIANTS;

export function Trt11Logo({ variant, height, className, decorative }: { variant: Trt11LogoVariant; height: number; className?: string; decorative?: boolean }) {
  const v = VARIANTS[variant];
  const width = Math.round((v.w / v.h) * height);
  return (
    // eslint-disable-next-line @next/next/no-img-element -- SVG estático; o export estático não usa otimização de imagem
    <img
      src={withBase(`/brand/${v.file}`)}
      width={width}
      height={height}
      alt={decorative ? '' : 'TRT-11ª Região, Tribunal Regional do Trabalho da 11ª Região, Amazonas e Roraima'}
      className={className}
      decoding="async"
    />
  );
}
