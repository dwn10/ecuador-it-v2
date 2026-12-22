import { useEffect, useRef, useState } from 'react';
import { Snowflake } from 'lucide-react';

interface Flake {
  x: number;
  y: number;
  r: number;
  speedY: number;
  driftX: number;
  phase: number;
  alpha: number;
}

function isDecemberNow(): boolean {
  return new Date().getMonth() === 11;
}

export default function SeasonalSnow() {
  const [activeSeason, setActiveSeason] = useState(false);
  const [enabled, setEnabled] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isDecemberNow()) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setActiveSeason(true);
    if (reduced) setEnabled(false);
  }, []);

  useEffect(() => {
    if (!activeSeason || !enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const maxFlakes = width < 768 ? 18 : 42;
    const flakes: Flake[] = Array.from({ length: maxFlakes }, (_, idx) => {
      const layer = idx % 3;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.2 + layer * 0.9,
        speedY: 0.4 + layer * 0.35,
        driftX: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.28 + layer * 0.16,
      };
    });

    const draw = () => {
      if (document.hidden) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.dataset.theme === 'light';
      const rgb = isLight ? '11, 94, 215' : '226, 238, 255';

      for (const f of flakes) {
        f.y += f.speedY;
        f.phase += 0.012;
        f.x += f.driftX + Math.sin(f.phase) * 0.25;

        if (f.y > height + 6) {
          f.y = -6;
          f.x = Math.random() * width;
        }
        if (f.x > width + 6) f.x = -6;
        if (f.x < -6) f.x = width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${f.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    window.addEventListener('resize', resize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [activeSeason, enabled]);

  if (!activeSeason) return null;

  return (
    <>
      {enabled && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30"
        />
      )}
      <button
        type="button"
        onClick={() => setEnabled((prev) => !prev)}
        aria-label={enabled ? 'Pausar efecto de nieve estacional' : 'Activar efecto de nieve estacional'}
        aria-pressed={enabled}
        title={enabled ? 'Pausar nieve' : 'Activar nieve'}
        className="btn-press fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-3 z-40 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/85 text-accent-text backdrop-blur-md hover:border-accent-text sm:bottom-5 sm:left-4"
      >
        <Snowflake className={`h-4 w-4 ${enabled ? '' : 'opacity-45'}`} aria-hidden="true" />
      </button>
    </>
  );
}
