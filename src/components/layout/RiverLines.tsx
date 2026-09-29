export function RiverLines({ className }: { className?: string }) {
  const lines = [0, 1, 2, 3, 4, 5, 6];
  return (
    <div className={['dz-river', className].filter(Boolean).join(' ')} aria-hidden="true">
      <svg viewBox="0 0 1440 420" preserveAspectRatio="none">
        {lines.map((i) => {
          const y = 150 + i * 36;
          const a = 18 + i * 4;
          const d = `M-400 ${y} C -250 ${y - a}, -50 ${y + a}, 120 ${y} S 440 ${y - a}, 600 ${y} S 920 ${y + a}, 1080 ${y} S 1400 ${y - a}, 1560 ${y} S 1880 ${y + a}, 2040 ${y}`;
          return <path key={i} d={d} className={`dz-river-line dz-river-${i % 3}`} style={{ animationDuration: `${48 + i * 9}s`, animationDelay: `${-i * 7}s` }} />;
        })}
      </svg>
    </div>
  );
}
