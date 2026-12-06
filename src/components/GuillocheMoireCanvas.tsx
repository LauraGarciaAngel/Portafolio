import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface GuillocheMoireCanvasProps {
  theme: 'dark' | 'light';
  lang: 'es' | 'en';
}

export function GuillocheMoireCanvas({ theme, lang }: GuillocheMoireCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0, active: false });
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const photoEl = photoRef.current;
    if (!canvas || !container || !photoEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationId = 0;
    let resizeRafId = 0;
    let width = 0;
    let height = 0;
    let cx = 0;
    let cy = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const isDark = theme === 'dark';
    const greenStroke = isDark ? '0, 255, 65' : '0, 122, 18';
    const accentStroke = isDark ? '255, 94, 58' : '194, 59, 28';

    let t = 0;

    const drawFrame = () => {
      if (width <= 0 || height <= 0) return;
      ctx.clearRect(0, 0, width, height);

      if (!reducedMotion) {
        t += 0.0045;
      }

      const targetX = pointerRef.current.active ? pointerRef.current.targetX : 0;
      const targetY = pointerRef.current.active ? pointerRef.current.targetY : 0;
      pointerRef.current.x += (targetX - pointerRef.current.x) * 0.06;
      pointerRef.current.y += (targetY - pointerRef.current.y) * 0.06;

      // Keep rosette strictly anchored to the top-left corner of the photo,
      // sized to fill the top & left margins so 1/4 tucks cleanly behind the photo
      const maxRadius = Math.max(Math.min(cx, cy) * 0.97, 90);
      const petals = 20;
      const steps = 480;
      const rotation = (reducedMotion ? 0 : t) + pointerRef.current.x * 0.003;

      // Outer & middle banknote-grade guilloché rosette rings
      const bands = [
        {
          count: 14,
          rStart: 0.14,
          rEnd: 0.42,
          amp: 0.05,
          freq: petals,
          phaseDir: 1,
          accentEvery: 5,
        },
        {
          count: 18,
          rStart: 0.36,
          rEnd: 0.72,
          amp: 0.075,
          freq: petals,
          phaseDir: -1,
          accentEvery: 6,
        },
        {
          count: 12,
          rStart: 0.68,
          rEnd: 0.92,
          amp: 0.07,
          freq: petals,
          phaseDir: 1,
          accentEvery: 4,
        },
      ];

      bands.forEach((band) => {
        for (let i = 0; i < band.count; i++) {
          const progress = i / Math.max(band.count - 1, 1);
          const baseR = maxRadius * (band.rStart + progress * (band.rEnd - band.rStart));
          const amp = maxRadius * band.amp;
          const phaseA = progress * Math.PI * 1.15 * band.phaseDir + rotation * band.phaseDir;
          const phaseB = -progress * Math.PI * 0.85 * band.phaseDir - rotation * 0.65;

          ctx.beginPath();
          for (let s = 0; s <= steps; s++) {
            const theta = (s / steps) * Math.PI * 2;
            const wave1 = Math.sin(band.freq * theta + phaseA);
            const wave2 = Math.cos(band.freq * theta + phaseB) * 0.45;
            const radius = baseR + amp * (wave1 + wave2) * 0.68;

            const px = cx + Math.cos(theta + rotation * 0.35) * radius;
            const py = cy + Math.sin(theta + rotation * 0.35) * radius;

            if (s === 0) {
              ctx.moveTo(px, py);
            } else {
              ctx.lineTo(px, py);
            }
          }
          ctx.closePath();

          const isAccent = i % band.accentEvery === 0;
          ctx.lineWidth = isAccent ? (isDark ? 0.95 : 1.1) : isDark ? 0.72 : 0.88;
          ctx.strokeStyle = isAccent
            ? `rgba(${accentStroke}, ${isDark ? 0.58 : 0.68})`
            : `rgba(${greenStroke}, ${isDark ? 0.42 : 0.56})`;
          ctx.stroke();
        }
      });

      // Counter-woven fine mesh inside the rosette for authentic Moiré interference
      const meshLoops = 10;
      for (let m = 0; m < meshLoops; m++) {
        const mFrac = m / (meshLoops - 1);
        const rMean = maxRadius * (0.24 + mFrac * 0.58);
        const rAmp = maxRadius * 0.095;
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * Math.PI * 2;
          const mod = Math.sin(petals * theta - mFrac * Math.PI * 2 - rotation * 1.4);
          const radius = rMean + rAmp * mod;
          const px = cx + Math.cos(theta) * radius;
          const py = cy + Math.sin(theta) * radius;
          if (s === 0) {
            ctx.moveTo(px, py);
          } else {
            ctx.lineTo(px, py);
          }
        }
        ctx.closePath();
        ctx.lineWidth = isDark ? 0.65 : 0.8;
        ctx.strokeStyle = `rgba(${greenStroke}, ${isDark ? 0.32 : 0.44})`;
        ctx.stroke();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const syncCanvasSize = () => {
      const nextWidth = Math.max(container.clientWidth, 280);
      const nextHeight = Math.max(container.clientHeight, 340);
      const nextCx = photoEl.offsetLeft;
      const nextCy = photoEl.offsetTop;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (
        nextWidth === width &&
        nextHeight === height &&
        nextCx === cx &&
        nextCy === cy &&
        nextDpr === dpr
      ) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      cx = nextCx;
      cy = nextCy;
      dpr = nextDpr;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (reducedMotion) {
        drawFrame();
      }
    };

    syncCanvasSize();
    if (!reducedMotion) {
      animationId = window.requestAnimationFrame(drawFrame);
    }

    const observer = new ResizeObserver(() => {
      if (resizeRafId) {
        window.cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        syncCanvasSize();
      });
    });
    observer.observe(container);
    observer.observe(photoEl);

    return () => {
      observer.disconnect();
      if (resizeRafId) {
        window.cancelAnimationFrame(resizeRafId);
      }
      if (animationId) {
        window.cancelAnimationFrame(animationId);
      }
    };
  }, [theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 44;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 44;
    pointerRef.current.targetX = nx;
    pointerRef.current.targetY = ny;
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full min-h-[440px] lg:min-h-[540px] select-none"
    >
      {/* Boxless rotating Roseta 07 behind the portrait, centered at the photo's top-left corner */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none block absolute inset-0 w-full h-full z-0"
        aria-label={
          lang === 'es'
            ? 'Roseta guilloché girando desde la esquina superior izquierda de la fotografía'
            : 'Guilloché rosette rotating from the top-left corner of the portrait'
        }
      />

      {/* Portrait in foreground: bottom-right placement so 1/4 of the rosette tucks behind it */}
      <div
        ref={photoRef}
        className="absolute right-0 bottom-0 w-[67%] h-[71%] z-10 overflow-hidden"
      >
        {!imageError ? (
          <img
            src={PROFILE.portraitUrl}
            alt={
              lang === 'es'
                ? 'Retrato de Laura García Ángel'
                : 'Portrait of Laura García Ángel'
            }
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-center bg-[var(--bg-surface-alt)] text-sm font-medium text-[var(--text-primary)]">
            {PROFILE.name}
          </div>
        )}
      </div>
    </div>
  );
}
