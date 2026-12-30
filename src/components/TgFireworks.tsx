import { useEffect, useRef } from 'react';

interface TgFireworksProps {
  /** Canvas width in CSS pixels */
  width?: number;
  /** Canvas height in CSS pixels */
  height?: number;
  /** Celebration intensity */
  variant?: 'compact' | 'hero';
  /** Incrementing trigger fires an extra celebratory volley */
  burstSignal?: number;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
  twinkle: boolean;
}

const COLORS = ['#C8102E', '#E31B3C', '#D4AF37', '#F3D77A', '#FFFFFF', '#FF6B7E'];
const COMPACT_COLORS = ['#C8102E', '#D4AF37', '#F3D77A', '#E31B3C', '#9E0B23'];

export function TgFireworks({
  width = 136,
  height = 84,
  variant = 'compact',
  burstSignal = 0,
  className = '',
}: TgFireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const spawnRef = useRef<((cx?: number, cy?: number, count?: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.scale(dpr, dpr);

    const palette = variant === 'hero' ? COLORS : COMPACT_COLORS;
    const particles: Particle[] = [];

    const spawnBurst = (cx?: number, cy?: number, count?: number) => {
      const radiusX = width * (variant === 'hero' ? 0.36 : 0.34);
      const radiusY = height * (variant === 'hero' ? 0.34 : 0.3);
      const angle = Math.random() * Math.PI * 2;
      const originX =
        cx ?? width / 2 + Math.cos(angle) * (radiusX * (0.45 + Math.random() * 0.55));
      const originY =
        cy ?? height / 2 + Math.sin(angle) * (radiusY * (0.45 + Math.random() * 0.55));

      const num = count ?? (variant === 'hero' ? 28 : 16);
      const baseColor = palette[Math.floor(Math.random() * palette.length)];
      const secondaryColor = palette[Math.floor(Math.random() * palette.length)];

      for (let i = 0; i < num; i++) {
        const theta = (Math.PI * 2 * i) / num + (Math.random() - 0.5) * 0.18;
        const speed =
          variant === 'hero'
            ? 1.05 + Math.random() * 1.9
            : 0.55 + Math.random() * 1.05;
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed,
          life: 0,
          maxLife: variant === 'hero' ? 48 + Math.random() * 34 : 34 + Math.random() * 22,
          size: variant === 'hero' ? 1.4 + Math.random() * 1.8 : 1.0 + Math.random() * 1.3,
          color: i % 2 === 0 ? baseColor : secondaryColor,
          trail: [],
          twinkle: Math.random() > 0.45,
        });
      }
    };

    spawnRef.current = spawnBurst;

    // Kick off gently right away
    spawnBurst(width * 0.25, height * 0.34);
    if (variant === 'hero') {
      spawnBurst(width * 0.76, height * 0.3);
    }

    let rafId = 0;
    let lastAuto = performance.now();
    const interval = variant === 'hero' ? 1150 : 2100;

    const tick = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      if (now - lastAuto > interval) {
        lastAuto = now;
        spawnBurst();
        if (variant === 'hero' && Math.random() > 0.35) {
          spawnBurst();
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life += 1;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > (variant === 'hero' ? 5 : 3)) {
          p.trail.shift();
        }

        p.vx *= 0.965;
        p.vy *= 0.965;
        p.vy += variant === 'hero' ? 0.022 : 0.015;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        let alpha = 1 - progress * progress;
        if (p.twinkle && progress > 0.55) {
          alpha *= 0.5 + 0.5 * Math.sin(p.life * 1.4);
        }

        // Draw spark tail
        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = p.color;
          ctx.globalAlpha = alpha * 0.48;
          ctx.lineWidth = p.size * 0.7;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        // Draw glowing spark head
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (1 - progress * 0.35), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafId);
      spawnRef.current = null;
    };
  }, [width, height, variant]);

  useEffect(() => {
    if (burstSignal > 0 && spawnRef.current) {
      spawnRef.current(width * 0.28, height * 0.35);
      spawnRef.current(width * 0.72, height * 0.32);
    }
  }, [burstSignal, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{ width, height }}
    />
  );
}
