import { useEffect, useRef } from "react";
import { useTheme } from "../lib/ThemeContext";

/**
 * Calm full-viewport flowing ASCII wave lattice (inspired by Craftwork ascii-effect
 * & SmoothUI ascii-render), tinted dynamically by the active UI theme.
 * Zero triangles, zero arcs, zero shooting stars.
 */

const ASCII_RAMP = "  ·.:-=+*#%@";
const ASCII_ACCENTS = ["0", "1", "+", ":", "·"];

export default function AmbientBackdrop() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  const repaintRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    repaintRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const pointer = { x: -2000, y: -2000, tx: -2000, ty: -2000, active: false };
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let elapsed = 0;
    let lastNow = performance.now();
    let lastDraw = -100;
    let raf = 0;

    const CELL_W = 22;
    const CELL_H = 24;

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(elapsed);
    };

    const draw = (t: number) => {
      const th = themeRef.current;
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL_W) + 1;
      const rows = Math.ceil(height / CELL_H) + 1;
      const scrollPhase = smoothScroll * 0.004;

      ctx.font = '500 11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const pActive = pointer.active;
      const px = pointer.x;
      const py = pointer.y;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H + CELL_H * 0.5;
        const ny = (r / rows) * 4.2;

        for (let c = 0; c < cols; c++) {
          const x = c * CELL_W + CELL_W * 0.5;
          const nx = (c / cols) * 6.0;

          // Calm organic topographic wave contours
          const w1 = Math.sin(nx * 0.85 + t * 0.42 + Math.cos(ny * 0.7 - t * 0.28 + scrollPhase));
          const w2 = Math.cos((nx - ny * 0.6) * 1.05 - t * 0.3 + scrollPhase * 0.75);
          const w3 = Math.sin(Math.hypot(nx - 3.0, ny - 2.1) * 1.5 - t * 0.48);

          let field = (w1 * 0.44 + w2 * 0.36 + w3 * 0.2 + 1) * 0.5;

          let pointerBoost = 0;
          if (pActive) {
            const dist = Math.hypot(x - px, y - py);
            if (dist < 200) {
              const falloff = 1 - dist / 200;
              const ripple = Math.sin(dist * 0.05 - t * 3.2) * 0.16 * falloff;
              field += ripple + falloff * 0.16;
              pointerBoost = falloff * falloff;
            }
          }

          const ridge = Math.pow(Math.max(0, Math.min(1, field)), 1.65);
          if (ridge < 0.24 && pointerBoost < 0.08) continue;

          // Soft edge framing keeps center copy clean and crisp
          const vx = (x / width - 0.5) * 2;
          const vy = (y / height - 0.5) * 2;
          const edgeMask = 0.48 + Math.min(0.62, (vx * vx + vy * vy) * 0.4);

          const alpha = Math.min(0.58, (ridge * 0.36 + pointerBoost * 0.28) * edgeMask);
          if (alpha < 0.03) continue;

          const idx = Math.min(ASCII_RAMP.length - 1, Math.floor(ridge * (ASCII_RAMP.length - 1)));
          let ch = ASCII_RAMP[idx];

          const hash = ((c * 73856093) ^ (r * 19349663) ^ Math.floor(t * 1.6)) >>> 0;
          if (ridge > 0.8 && hash % 23 === 0) {
            ch = ASCII_ACCENTS[hash % ASCII_ACCENTS.length];
          }
          if (ch === " ") continue;

          if (pointerBoost > 0.26 || ridge > 0.84) {
            ctx.fillStyle = `rgba(${th.lightRgb}, ${alpha.toFixed(3)})`;
          } else if (ridge > 0.54) {
            ctx.fillStyle = `rgba(${th.accentRgb}, ${(alpha * 0.92).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(${th.deepRgb}, ${(alpha * 0.82).toFixed(3)})`;
          }
          ctx.fillText(ch, x, y);
        }
      }
    };

    repaintRef.current = () => draw(elapsed);

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsed += dt;
      smoothScroll += (scrollY - smoothScroll) * Math.min(1, dt * 6);
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8);

      // ~26fps refresh is smooth for drifting ASCII waves and light on CPU/battery
      if (elapsed - lastDraw >= 0.038) {
        lastDraw = elapsed;
        draw(elapsed);
      }

      if (!reducedMotion && !document.hidden) {
        raf = requestAnimationFrame(loop);
      }
    };

    const start = () => {
      if (reducedMotion || document.hidden || raf) return;
      lastNow = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointer.active) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      }
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
      if (reducedMotion) {
        smoothScroll = scrollY;
        draw(elapsed);
      }
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotion = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stop();
        draw(elapsed);
      } else {
        start();
      }
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotion);

    resize();
    if (!reducedMotion) start();

    return () => {
      stop();
      repaintRef.current = null;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <>
      {/* Subtle themed atmospheric depth gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-colors duration-500"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 72% 24%, rgba(${theme.accentRgb}, 0.08) 0%, rgba(${theme.deepRgb}, 0.03) 42%, transparent 72%), radial-gradient(ellipse 68% 58% at 18% 78%, rgba(${theme.deepRgb}, 0.075) 0%, transparent 62%), radial-gradient(ellipse 60% 55% at 50% 50%, rgba(${theme.bgRgb}, 0.4) 0%, ${theme.bgDeep} 100%)`,
        }}
      />

      {/* Pure flowing ASCII wave field */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Grounding top/bottom vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background: `linear-gradient(180deg, rgba(${theme.bgRgb}, 0.48) 0%, transparent 15%, transparent 86%, rgba(${theme.bgRgb}, 0.56) 100%)`,
        }}
      />
    </>
  );
}
