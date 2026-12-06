interface ProjectPatternArtworkProps {
  projectId: string;
}

export function ProjectPatternArtwork({ projectId }: ProjectPatternArtworkProps) {
  const cx = 180;
  const cy = 96;

  // Generate unique geometric guilloché/moiré pattern per project
  if (projectId === 'tcnocenter') {
    const rings = [24, 38, 52, 66, 80, 94];
    const petals = Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * Math.PI * 2;
      const x2 = cx + Math.cos(angle) * 86;
      const y2 = cy + Math.sin(angle) * 86;
      return { x2, y2, i };
    });

    return (
      <svg
        viewBox="0 0 360 192"
        className="w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        {rings.map((r, idx) => (
          <circle
            key={r}
            cx={cx - (idx % 2 === 0 ? 6 : -6)}
            cy={cy}
            r={r}
            stroke={idx === 3 ? 'var(--brand-accent)' : 'var(--brand-green)'}
            strokeOpacity={idx === 3 ? 0.65 : 0.36 + idx * 0.04}
            strokeWidth="1.05"
          />
        ))}
        {petals.map(({ x2, y2, i }) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={x2}
            y2={y2}
            stroke="var(--brand-green)"
            strokeOpacity="0.28"
            strokeWidth="0.85"
          />
        ))}
        <rect
          x={cx - 46}
          y={cy - 46}
          width="92"
          height="92"
          rx="14"
          transform={`rotate(45 ${cx} ${cy})`}
          stroke="var(--brand-accent)"
          strokeOpacity="0.58"
          strokeWidth="1.15"
        />
      </svg>
    );
  }

  if (projectId === 'gmsf') {
    const count = 14;
    return (
      <svg viewBox="0 0 360 192" className="w-full h-full" fill="none" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => {
          const r = 18 + i * 7.5;
          return (
            <ellipse
              key={i}
              cx={cx - 18 + (i % 3) * 18}
              cy={cy}
              rx={r * 1.25}
              ry={r * 0.68}
              stroke={i % 4 === 0 ? 'var(--brand-accent)' : 'var(--brand-green)'}
              strokeOpacity={i % 4 === 0 ? 0.62 : 0.38}
              strokeWidth="1.05"
            />
          );
        })}
      </svg>
    );
  }

  if (projectId === 'domi') {
    const paths = [0, 1, 2, 3, 4].map((layer) => {
      const pts: string[] = [];
      const R = 54 + layer * 7;
      const r = 18;
      const d = 26 + layer * 4;
      for (let s = 0; s <= 180; s++) {
        const theta = (s / 180) * Math.PI * 6;
        const x =
          cx + (R - r) * Math.cos(theta + layer * 0.3) + d * Math.cos(((R - r) / r) * theta);
        const y =
          cy + (R - r) * Math.sin(theta + layer * 0.3) - d * Math.sin(((R - r) / r) * theta);
        pts.push(`${s === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return { d: pts.join(' '), layer };
    });

    return (
      <svg viewBox="0 0 360 192" className="w-full h-full" fill="none" aria-hidden="true">
        {paths.map(({ d, layer }) => (
          <path
            key={layer}
            d={d}
            stroke={layer === 2 ? 'var(--brand-accent)' : 'var(--brand-green)'}
            strokeOpacity={layer === 2 ? 0.7 : 0.45}
            strokeWidth="1.1"
          />
        ))}
      </svg>
    );
  }

  if (projectId === 'rovent') {
    return (
      <svg viewBox="0 0 360 192" className="w-full h-full" fill="none" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => {
          const offset = i * 14 - 40;
          return (
            <path
              key={i}
              d={`M ${offset} 192 Q ${offset + 90} 96 ${offset + 180} 0`}
              stroke={i % 5 === 0 ? 'var(--brand-accent)' : 'var(--brand-green)'}
              strokeOpacity={i % 5 === 0 ? 0.62 : 0.38}
              strokeWidth="1.05"
            />
          );
        })}
        {Array.from({ length: 14 }, (_, i) => {
          const offset = i * 16 - 20;
          return (
            <path
              key={`rev-${i}`}
              d={`M ${offset} 0 Q ${offset + 80} 96 ${offset + 170} 192`}
              stroke="var(--brand-green)"
              strokeOpacity="0.3"
              strokeWidth="0.95"
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 192" className="w-full h-full" fill="none" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => {
        const y = 24 + i * 13;
        return (
          <path
            key={`h-${i}`}
            d={`M 24 ${y} Q 180 ${y + (i % 2 === 0 ? 14 : -14)} 336 ${y}`}
            stroke={i === 5 || i === 6 ? 'var(--brand-accent)' : 'var(--brand-green)'}
            strokeOpacity={i === 5 || i === 6 ? 0.65 : 0.38}
            strokeWidth="1.05"
          />
        );
      })}
      {Array.from({ length: 11 }, (_, i) => {
        const x = 44 + i * 27;
        return (
          <line
            key={`v-${i}`}
            x1={x}
            y1="16"
            x2={x}
            y2="176"
            stroke="var(--brand-green)"
            strokeOpacity="0.24"
            strokeWidth="0.9"
          />
        );
      })}
    </svg>
  );
}
