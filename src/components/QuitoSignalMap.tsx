import { useEffect, useRef } from 'react';

interface SignalNode {
  id: string;
  label: string;
  /** Normalized coordinates (0..1) relative to the right-focused map area */
  nx: number;
  ny: number;
  primary?: boolean;
  speed: number;
  offset: number;
}

const NODES: SignalNode[] = [
  { id: 'quito', label: 'QUITO · HQ', nx: 0.68, ny: 0.52, primary: true, speed: 0, offset: 0 },
  { id: 'guayaquil', label: 'GUAYAQUIL', nx: 0.61, ny: 0.64, speed: 0.34, offset: 0.1 },
  { id: 'bogota', label: 'BOGOTÁ', nx: 0.75, ny: 0.36, speed: 0.28, offset: 0.35 },
  { id: 'lima', label: 'LIMA', nx: 0.69, ny: 0.78, speed: 0.26, offset: 0.6 },
  { id: 'cdmx', label: 'CDMX', nx: 0.48, ny: 0.24, speed: 0.22, offset: 0.2 },
  { id: 'miami', label: 'MIAMI', nx: 0.67, ny: 0.16, speed: 0.25, offset: 0.78 },
  { id: 'santiago', label: 'SANTIAGO', nx: 0.80, ny: 0.88, speed: 0.21, offset: 0.48 },
  { id: 'europa', label: 'EUROPA', nx: 0.93, ny: 0.26, speed: 0.19, offset: 0.88 },
];

function quadPoint(
  t: number,
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
) {
  const inv = 1 - t;
  return {
    x: inv * inv * x0 + 2 * inv * t * cx + t * t * x1,
    y: inv * inv * y0 + 2 * inv * t * cy + t * t * y1,
  };
}

export default function QuitoSignalMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isDark = document.documentElement.classList.contains('dark');

    const measure = () => {
      const container = canvas.closest('section') ?? canvas.parentElement ?? canvas;
      const rect = container.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const getCoords = (node: SignalNode) => {
      const isMobile = width < 640;
      if (isMobile) {
        // Shift softly on mobile so the hub sits gracefully behind the header
        return {
          x: (node.nx - 0.18) * width,
          y: node.ny * height,
        };
      }
      return {
        x: node.nx * width,
        y: node.ny * height,
      };
    };

    const draw = (timeMs: number) => {
      const tSec = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const hub = getCoords(NODES[0]);
      const isMobile = width < 640;

      // Subtle ambient radial glow centered on Quito
      const glowRadius = Math.min(width, height) * (isMobile ? 0.65 : 0.72);
      const glow = ctx.createRadialGradient(hub.x, hub.y, 6, hub.x, hub.y, glowRadius);
      if (isDark) {
        glow.addColorStop(0, 'rgba(37, 130, 255, 0.22)');
        glow.addColorStop(0.45, 'rgba(21, 101, 216, 0.08)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        glow.addColorStop(0, 'rgba(21, 101, 216, 0.14)');
        glow.addColorStop(0.5, 'rgba(21, 101, 216, 0.04)');
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Subtle coordinate grid lines near the right half
      const gridAlpha = isDark ? 0.05 : 0.06;
      ctx.strokeStyle = isDark
        ? `rgba(148, 197, 255, ${gridAlpha})`
        : `rgba(21, 101, 216, ${gridAlpha})`;
      ctx.lineWidth = 1;
      const step = 48;
      for (let gx = Math.floor(width * 0.42); gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(width * 0.42, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Expanding radar rings from Quito
      for (let r = 0; r < 3; r += 1) {
        const phase = prefersReduced ? (r + 1) / 3 : ((tSec * 0.28 + r / 3) % 1);
        const radius = 14 + phase * (isMobile ? 110 : 175);
        const alpha = (1 - phase) * (isDark ? 0.35 : 0.28);
        ctx.beginPath();
        ctx.arc(hub.x, hub.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(99, 168, 255, ${alpha})`
          : `rgba(21, 101, 216, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Signal arcs + animated packets between Quito and each node
      for (let i = 1; i < NODES.length; i += 1) {
        const node = NODES[i];
        const target = getCoords(node);
        const midX = (hub.x + target.x) * 0.5;
        const midY = (hub.y + target.y) * 0.5;
        const dx = target.x - hub.x;
        const dy = target.y - hub.y;
        // Subtle perpendicular curve offset
        const ctrlX = midX - dy * 0.18;
        const ctrlY = midY + dx * 0.14;

        // Base arc
        ctx.beginPath();
        ctx.moveTo(hub.x, hub.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, target.x, target.y);
        ctx.strokeStyle = isDark ? 'rgba(99, 168, 255, 0.22)' : 'rgba(21, 101, 216, 0.20)';
        ctx.lineWidth = 1.15;
        ctx.stroke();

        // Traveling signal pulse packet
        if (!prefersReduced) {
          const p = (tSec * node.speed + node.offset) % 1;
          const pt = quadPoint(p, hub.x, hub.y, ctrlX, ctrlY, target.x, target.y);

          // Glowing halo
          const pGlow = ctx.createRadialGradient(pt.x, pt.y, 0.5, pt.x, pt.y, 8);
          if (i % 3 === 0) {
            // Accent coral signal packet for visual rhythm
            pGlow.addColorStop(0, isDark ? 'rgba(255, 138, 92, 0.95)' : 'rgba(234, 88, 12, 0.9)');
            pGlow.addColorStop(1, 'rgba(255, 138, 92, 0)');
          } else {
            pGlow.addColorStop(0, isDark ? 'rgba(130, 195, 255, 0.95)' : 'rgba(21, 101, 216, 0.9)');
            pGlow.addColorStop(1, 'rgba(59, 130, 246, 0)');
          }
          ctx.fillStyle = pGlow;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 8, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = isDark ? '#ffffff' : '#0f3d8a';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Destination node dot
        ctx.beginPath();
        ctx.arc(target.x, target.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? '#63a8ff' : '#1565d8';
        ctx.fill();

        // Crisp micro-label on tablet/desktop
        if (!isMobile) {
          ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = isDark ? 'rgba(226, 232, 240, 0.62)' : 'rgba(15, 23, 42, 0.55)';
          ctx.fillText(node.label, target.x + 8, target.y + 3);
        }
      }

      // Quito HQ primary glowing beacon
      const hubGlow = ctx.createRadialGradient(hub.x, hub.y, 2, hub.x, hub.y, 22);
      hubGlow.addColorStop(0, isDark ? 'rgba(99, 168, 255, 0.95)' : 'rgba(21, 101, 216, 0.85)');
      hubGlow.addColorStop(1, 'rgba(21, 101, 216, 0)');
      ctx.fillStyle = hubGlow;
      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 22, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? '#ffffff' : '#1565d8';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(hub.x, hub.y, 9, 0, Math.PI * 2);
      ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(21, 101, 216, 0.5)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Quito HQ badge label
      ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = isDark ? '#ffffff' : '#0f172a';
      ctx.fillText('QUITO · ECUADOR', hub.x + 14, hub.y + 4);
    };

    const loop = (now: number) => {
      if (!document.hidden) {
        draw(now);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    measure();
    if (prefersReduced) {
      draw(0);
    } else {
      rafId = window.requestAnimationFrame(loop);
    }

    const onResize = () => {
      measure();
      if (prefersReduced) draw(0);
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains('dark');
      if (prefersReduced) draw(0);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', onResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
