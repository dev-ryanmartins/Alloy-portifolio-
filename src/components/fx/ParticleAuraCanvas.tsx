import { useEffect, useRef } from 'react';
import { ParticlePreset } from '../../data/graphicsFxConfig';

interface ParticleAuraCanvasProps {
  preset: ParticlePreset;
  colorPrimary: string;
  colorSecondary: string;
  shape?: 'ring' | 'rect';
  density?: number;
  className?: string;
}

interface Particle {
  angle: number;
  radiusOffset: number;
  speed: number;
  size: number;
  alpha: number;
  phase: number;
  xRatio: number;
  yRatio: number;
  vx: number;
  vy: number;
  useSecondary: boolean;
}

export function ParticleAuraCanvas({
  preset,
  colorPrimary,
  colorSecondary,
  shape = 'ring',
  density = 18,
  className = '',
}: ParticleAuraCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.clientWidth || 160;
    let height = canvas.clientHeight || 160;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const syncDimensions = () => {
      const w = canvas.clientWidth || 160;
      const h = canvas.clientHeight || 160;
      if (w !== width || h !== height || canvas.width !== Math.round(w * dpr)) {
        width = w;
        height = h;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
    };
    syncDimensions();

    const goldenAngle = 2.399963229728653; // ~137.508 deg phyllotaxis symmetry
    const particles: Particle[] = Array.from({ length: density }, (_, idx) => ({
      angle: idx * goldenAngle + (idx % 2) * 0.15,
      radiusOffset: 0.35 + ((idx * 0.6180339) % 1) * 0.12,
      speed:
        (preset === 'kinetic-lightning' ? 0.032 : 0.011) *
        (0.75 + ((idx % 5) * 0.11)),
      size:
        preset === 'shadow-mist'
          ? 2.2 + (idx % 4) * 0.6
          : 1.2 + (idx % 3) * 0.65,
      alpha: 0.38 + ((idx * 0.37) % 0.52),
      phase: idx * goldenAngle,
      xRatio: ((idx * 0.6180339) % 1),
      yRatio: ((idx * 0.381966) % 1),
      vx: (((idx % 7) - 3) * 0.055),
      vy:
        preset === 'incandescent-embers' || preset === 'gold-sparks'
          ? -(0.22 + (idx % 4) * 0.11)
          : (((idx % 5) - 2) * 0.06),
      useSecondary: idx % 3 === 0,
    }));

    let isVisible = false;
    let rafId = 0;
    let lastTime = 0;

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const nowVisible = entries[0]?.isIntersecting ?? false;
              if (nowVisible && !isVisible) {
                isVisible = true;
                rafId = requestAnimationFrame(tick);
              } else if (!nowVisible && isVisible) {
                isVisible = false;
                if (rafId) cancelAnimationFrame(rafId);
              }
            },
            { threshold: 0.05 }
          )
        : null;

    observer?.observe(canvas);

    const drawStarGlint = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r * 1.9);
      ctx.lineTo(x + r * 0.45, y - r * 0.45);
      ctx.lineTo(x + r * 1.9, y);
      ctx.lineTo(x + r * 0.45, y + r * 0.45);
      ctx.lineTo(x, y + r * 1.9);
      ctx.lineTo(x - r * 0.45, y + r * 0.45);
      ctx.lineTo(x - r * 1.9, y);
      ctx.lineTo(x - r * 0.45, y - r * 0.45);
      ctx.closePath();
      ctx.fill();
    };

    const tick = (now: number) => {
      if (!isVisible) return;
      if (now - lastTime < 15) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastTime = now;

      syncDimensions();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const t = now * 0.001;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const col = p.useSecondary ? colorSecondary : colorPrimary;

        if (shape === 'ring') {
          p.angle += p.speed;
          const r =
            Math.min(width, height) *
            (p.radiusOffset + Math.sin(t * 2 + p.phase) * 0.025);
          const x = cx + Math.cos(p.angle) * r;
          const y = cy + Math.sin(p.angle) * r;
          const pulseAlpha =
            p.alpha * (0.55 + 0.45 * Math.sin(t * 3.1 + p.phase));

          ctx.globalAlpha = pulseAlpha;
          ctx.fillStyle = col;

          if (preset === 'kinetic-lightning' && Math.sin(t * 9 + p.phase) > 0.65) {
            const tx = x - Math.sin(p.angle) * 7.5;
            const ty = y + Math.cos(p.angle) * 7.5;
            ctx.strokeStyle = col;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo((x + tx) * 0.5 + Math.sin(t * 17 + i) * 2.1, (y + ty) * 0.5 + Math.cos(t * 19 + i) * 2.1);
            ctx.lineTo(tx, ty);
            ctx.stroke();
          } else if (
            (preset === 'gold-sparks' || preset === 'cosmic-dust' || preset === 'arcane-sparks') &&
            i % 4 === 0
          ) {
            drawStarGlint(x, y, p.size * 1.15);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        } else {
          p.xRatio += p.vx / Math.max(width, 1);
          p.yRatio += p.vy / Math.max(height, 1);
          if (p.xRatio < 0) p.xRatio = 1;
          if (p.xRatio > 1) p.xRatio = 0;
          if (p.yRatio < 0) p.yRatio = 1;
          if (p.yRatio > 1) p.yRatio = 0;

          const x = p.xRatio * width;
          const y = p.yRatio * height;
          const edgeDist = Math.min(x, width - x, y, height - y);
          const edgeMask = edgeDist < 16 ? 1 : 0.22;
          ctx.globalAlpha =
            p.alpha * edgeMask * (0.55 + 0.45 * Math.sin(t * 2.5 + p.phase));
          ctx.fillStyle = col;
          if (i % 5 === 0 && preset !== 'shadow-mist') {
            drawStarGlint(x, y, p.size);
          } else {
            ctx.beginPath();
            ctx.arc(x, y, p.size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(tick);
    };

    if (!observer) {
      isVisible = true;
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      isVisible = false;
      if (rafId) cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [preset, colorPrimary, colorSecondary, shape, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
