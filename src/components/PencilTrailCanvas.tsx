import { useEffect, useRef } from 'react';

interface StrokePoint {
  x: number; // page-relative X
  y: number; // page-relative Y
  t: number; // creation timestamp (performance.now)
}

interface Stroke {
  color: string;
  width: number;
  points: StrokePoint[];
}

const PALETTE = ['#163A6D', '#FF5C8D', '#00C49A', '#4DA8FF', '#E0A800'];
const HOLD_MS = 2200;
const FADE_MS = 1000;
const TOTAL_LIFE_MS = HOLD_MS + FADE_MS;

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest('a, button, input, textarea, select, iframe, [role="button"], [role="option"]')
  );
}

/**
 * Full-page non-blocking drawing canvas: click & drag anywhere on desktop/pen
 * to doodle with the pencil cursor; strokes hold briefly and smoothly auto-erase.
 */
export function PencilTrailCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const strokes: Stroke[] = [];
    let currentStroke: Stroke | null = null;
    let colorIdx = 0;
    let rafId: number | null = null;
    let isDrawing = false;
    let activePointerId: number | null = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      const now = performance.now();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const sx = window.scrollX;
      const sy = window.scrollY;

      ctx.clearRect(0, 0, vw, vh);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Prune fully erased strokes and render active segments
      for (let s = strokes.length - 1; s >= 0; s--) {
        const stroke = strokes[s];
        // Drop expired points
        while (stroke.points.length > 0 && now - stroke.points[0].t >= TOTAL_LIFE_MS) {
          stroke.points.shift();
        }
        if (stroke.points.length === 0) {
          strokes.splice(s, 1);
          continue;
        }

        // Single dot tap
        if (stroke.points.length === 1) {
          const p = stroke.points[0];
          const age = now - p.t;
          const alpha = age <= HOLD_MS ? 0.9 : 0.9 * (1 - (age - HOLD_MS) / FADE_MS);
          if (alpha > 0.01) {
            ctx.globalAlpha = alpha;
            ctx.fillStyle = stroke.color;
            ctx.beginPath();
            ctx.arc(p.x - sx, p.y - sy, stroke.width * 0.55, 0, Math.PI * 2);
            ctx.fill();
          }
          continue;
        }

        // Draw smooth segments with per-segment age fade so tail erases organically first
        for (let i = 1; i < stroke.points.length; i++) {
          const p0 = stroke.points[i - 1];
          const p1 = stroke.points[i];
          const age = now - p1.t;
          const fadeRatio =
            age <= HOLD_MS ? 1 : Math.max(0, 1 - (age - HOLD_MS) / FADE_MS);
          if (fadeRatio <= 0.01) continue;

          ctx.globalAlpha = 0.88 * fadeRatio;
          ctx.strokeStyle = stroke.color;
          ctx.lineWidth = stroke.width * (0.45 + 0.55 * fadeRatio);

          ctx.beginPath();
          if (i === 1) {
            ctx.moveTo(p0.x - sx, p0.y - sy);
            ctx.lineTo(p1.x - sx, p1.y - sy);
          } else {
            const pPrev = stroke.points[i - 2];
            const mid0x = (pPrev.x + p0.x) * 0.5 - sx;
            const mid0y = (pPrev.y + p0.y) * 0.5 - sy;
            const mid1x = (p0.x + p1.x) * 0.5 - sx;
            const mid1y = (p0.y + p1.y) * 0.5 - sy;
            ctx.moveTo(mid0x, mid0y);
            ctx.quadraticCurveTo(p0.x - sx, p0.y - sy, mid1x, mid1y);
          }
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;

      if (strokes.length > 0 || isDrawing) {
        rafId = window.requestAnimationFrame(drawFrame);
      } else {
        rafId = null;
      }
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      // Only mouse/pen left button; keep touch scrolling 100% native
      if (e.pointerType === 'touch' || e.button !== 0) return;
      if (isInteractiveTarget(e.target)) return;

      isDrawing = true;
      activePointerId = e.pointerId;
      document.body.classList.add('is-pencil-drawing');

      const stroke: Stroke = {
        color: PALETTE[colorIdx % PALETTE.length],
        width: 4.2,
        points: [
          {
            x: e.clientX + window.scrollX,
            y: e.clientY + window.scrollY,
            t: performance.now(),
          },
        ],
      };
      colorIdx += 1;
      currentStroke = stroke;
      strokes.push(stroke);
      ensureLoop();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDrawing || !currentStroke || e.pointerId !== activePointerId) return;
      const x = e.clientX + window.scrollX;
      const y = e.clientY + window.scrollY;
      const last = currentStroke.points[currentStroke.points.length - 1];
      const dx = x - last.x;
      const dy = y - last.y;
      if (dx * dx + dy * dy < 6) return; // keep points crisp & lightweight
      currentStroke.points.push({ x, y, t: performance.now() });
      ensureLoop();
    };

    const stopDrawing = () => {
      if (!isDrawing) return;
      isDrawing = false;
      activePointerId = null;
      currentStroke = null;
      document.body.classList.remove('is-pencil-drawing');
    };

    const onScroll = () => {
      if (strokes.length > 0) ensureLoop();
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', stopDrawing, { passive: true });
    window.addEventListener('pointercancel', stopDrawing, { passive: true });
    window.addEventListener('blur', stopDrawing);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.body.classList.remove('is-pencil-drawing');
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', stopDrawing);
      window.removeEventListener('pointercancel', stopDrawing);
      window.removeEventListener('blur', stopDrawing);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
