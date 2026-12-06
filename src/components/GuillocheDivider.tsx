export function GuillocheDivider() {
  // Parametric SVG ribbon with dual phase-shifted guilloché wave strands
  const width = 1200;
  const height = 40;
  const mid = height / 2;

  const buildWavePath = (phase: number, freq: number, amp: number) => {
    const points: string[] = [];
    for (let x = 0; x <= width; x += 12) {
      const y =
        mid +
        Math.sin((x / width) * Math.PI * freq + phase) * amp *
          Math.cos((x / width) * Math.PI * 2);
      points.push(`${x === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(2)}`);
    }
    return points.join(' ');
  };

  return (
    <div className="w-full overflow-hidden py-3 select-none" aria-hidden="true">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="w-full h-7 opacity-95 dark:opacity-75"
        fill="none"
      >
        <path
          d={buildWavePath(0, 14, 13)}
          stroke="var(--brand-green)"
          strokeOpacity="0.52"
          strokeWidth="1.05"
        />
        <path
          d={buildWavePath(Math.PI * 0.5, 14, 13)}
          stroke="var(--brand-green)"
          strokeOpacity="0.34"
          strokeWidth="1"
        />
        <path
          d={buildWavePath(Math.PI, 14, 13)}
          stroke="var(--brand-accent)"
          strokeOpacity="0.46"
          strokeWidth="0.95"
        />
        <path
          d={buildWavePath(Math.PI * 1.5, 14, 13)}
          stroke="var(--brand-green)"
          strokeOpacity="0.28"
          strokeWidth="0.85"
        />
      </svg>
    </div>
  );
}
