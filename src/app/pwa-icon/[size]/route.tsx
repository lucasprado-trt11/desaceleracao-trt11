import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export function generateStaticParams() {
  return [{ size: '192.png' }, { size: '512.png' }, { size: '180.png' }];
}

/** Ícone do app: ondas de rio e um ponto de luz sobre o azul institucional. */
export async function GET(_req: Request, { params }: { params: Promise<{ size: string }> }) {
  const px = parseInt((await params).size, 10) || 512;
  const s = px;
  return new ImageResponse(
    (
      <div style={{ width: s, height: s, display: 'flex', background: '#0F3557' }}>
        <svg width={s} height={s} viewBox="0 0 100 100">
          <circle cx="68" cy="30" r="9" fill="#D8A742" />
          <path d="M8 56 C 24 46, 36 66, 52 56 S 80 46, 92 54" fill="none" stroke="#6FC2B6" strokeWidth="5" strokeLinecap="round" />
          <path d="M8 70 C 24 60, 36 80, 52 70 S 80 60, 92 68" fill="none" stroke="#DCEAF5" strokeWidth="5" strokeLinecap="round" />
          <path d="M8 84 C 24 74, 36 94, 52 84 S 80 74, 92 82" fill="none" stroke="#2D7A72" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { width: s, height: s },
  );
}
