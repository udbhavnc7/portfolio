import { useEffect, useRef, useState } from "react";
import { Compass, Sparkles, Terminal } from "lucide-react";

/**
 * Full-viewport animated backdrop combining:
 * - Flowing ASCII wave lattice (inspired by Craftwork ascii-effect & SmoothUI ascii-render)
 * - Sweeping rotating celestial constellation arcs with comet pulses (inspired by ThreeUI predictive-arc)
 * - Drifting interactive star constellation network with pointer gravity (inspired by ThreeUI constellation-field)
 *
 * Pure Canvas2D, zero extra dependencies, pauses off-tab, honors prefers-reduced-motion.
 */

export type BackdropMode = "hybrid" | "arcs" | "ascii";

const STORAGE_KEY = "unc-backdrop-mode";
const ASCII_RAMP = "  ·.:-=+*x#%@";
const ASCII_ACCENTS = ["0", "1", "◇", "/", "+", ":", "·"];

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  speed: number;
  accent: boolean;
}

interface ArcRing {
  radiusFactor: number;
  tilt: number; // ellipse vertical compression (0.28..0.95)
  angle: number; // rotation of ellipse axis in rad
  spinSpeed: number; // base angular speed
  direction: 1 | -1;
  dash: number[];
  strokeAlpha: number;
  width: number;
  nodeCount: number;
  nodeOffsets: number[];
  nodeSizes: number[];
  cometOffset: number;
  cometSpeed: number;
  ticks?: boolean;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  len: number;
}

const MODES: { id: BackdropMode; label: string; Icon: typeof Sparkles }[] = [
  { id: "hybrid", label: "Arc + ASCII", Icon: Sparkles },
  { id: "arcs", label: "Arcs", Icon: Compass },
  { id: "ascii", label: "ASCII", Icon: Terminal },
];

function readInitialMode(): BackdropMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "hybrid" || saved === "arcs" || saved === "ascii") return saved;
  } catch {
    // ignore storage failures
  }
  return "hybrid";
}

function buildArcs(): ArcRing[] {
  const mkOffsets = (n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => (i / n) * Math.PI * 2 + Math.sin(seed + i * 2.13) * 0.28);
  const mkSizes = (n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => 1.3 + ((Math.sin(seed * 3.7 + i * 4.91) + 1) / 2) * 1.9);

  return [
    {
      radiusFactor: 0.34,
      tilt: 0.92,
      angle: -0.25,
      spinSpeed: 0.045,
      direction: 1,
      dash: [3, 9],
      strokeAlpha: 0.2,
      width: 1,
      nodeCount: 7,
      nodeOffsets: mkOffsets(7, 1.2),
      nodeSizes: mkSizes(7, 1.2),
      cometOffset: 0.6,
      cometSpeed: 0.28,
      ticks: true,
    },
    {
      radiusFactor: 0.48,
      tilt: 0.48,
      angle: -0.34,
      spinSpeed: 0.032,
      direction: -1,
      dash: [],
      strokeAlpha: 0.16,
      width: 1,
      nodeCount: 9,
      nodeOffsets: mkOffsets(9, 2.7),
      nodeSizes: mkSizes(9, 2.7),
      cometOffset: 2.3,
      cometSpeed: 0.22,
    },
    {
      radiusFactor: 0.64,
      tilt: 0.86,
      angle: 0.18,
      spinSpeed: 0.02,
      direction: 1,
      dash: [14, 18, 2, 10],
      strokeAlpha: 0.15,
      width: 1,
      nodeCount: 11,
      nodeOffsets: mkOffsets(11, 4.1),
      nodeSizes: mkSizes(11, 4.1),
      cometOffset: 4.1,
      cometSpeed: 0.16,
    },
    {
      radiusFactor: 0.82,
      tilt: 0.62,
      angle: 0.52,
      spinSpeed: 0.014,
      direction: -1,
      dash: [2, 14],
      strokeAlpha: 0.14,
      width: 1,
      nodeCount: 10,
      nodeOffsets: mkOffsets(10, 5.8),
      nodeSizes: mkSizes(10, 5.8),
      cometOffset: 1.4,
      cometSpeed: 0.12,
      ticks: true,
    },
  ];
}

function pointOnEllipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  axisAngle: number,
  theta: number
) {
  const lx = Math.cos(theta) * rx;
  const ly = Math.sin(theta) * ry;
  const cosA = Math.cos(axisAngle);
  const sinA = Math.sin(axisAngle);
  return {
    x: cx + lx * cosA - ly * sinA,
    y: cy + lx * sinA + ly * cosA,
  };
}

export default function AmbientBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<BackdropMode>(readInitialMode);
  const modeRef = useRef<BackdropMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // ignore storage failures
    }
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let stars: Star[] = [];
    const arcs = buildArcs();
    let meteor: Meteor | null = null;
    let nextMeteorAt = 3.5;

    const pointer = {
      x: -2000,
      y: -2000,
      tx: -2000,
      ty: -2000,
      active: false,
    };

    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let elapsed = 0;
    let lastNow = performance.now();
    let raf = 0;
    // Offscreen ASCII buffer refreshed at ~25fps so arcs/stars stay silky 60fps
    const asciiCanvas = document.createElement("canvas");
    const asciiCtx = asciiCanvas.getContext("2d", { alpha: true });
    let lastAsciiDraw = -100;
    let lastAsciiMode: BackdropMode = modeRef.current;

    const CELL_W = 20;
    const CELL_H = 22;

    const initStars = () => {
      const count = width < 768 ? 38 : Math.min(92, Math.round((width * height) / 17000));
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: 0.9 + Math.random() * 1.65,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 1.4,
        accent: i % 5 === 0,
      }));
    };

    const resize = () => {
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      asciiCanvas.width = Math.round(width * dpr);
      asciiCanvas.height = Math.round(height * dpr);
      asciiCtx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastAsciiDraw = -100;
      initStars();
      if (reducedMotion) draw(0.016);
    };

    const drawAsciiField = (t: number, intensity: number) => {
      if (!asciiCtx) return;
      if (modeRef.current === lastAsciiMode && !reducedMotion && t - lastAsciiDraw < 0.04) {
        ctx.drawImage(asciiCanvas, 0, 0, width, height);
        return;
      }
      lastAsciiDraw = t;
      lastAsciiMode = modeRef.current;

      asciiCtx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / CELL_W) + 1;
      const rows = Math.ceil(height / CELL_H) + 1;
      const scrollPhase = smoothScroll * 0.0045;

      asciiCtx.font = '500 11px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace';
      asciiCtx.textAlign = "center";
      asciiCtx.textBaseline = "middle";

      const pActive = pointer.active;
      const px = pointer.x;
      const py = pointer.y;

      for (let r = 0; r < rows; r++) {
        const y = r * CELL_H + CELL_H * 0.5;
        const ny = (r / rows) * 4.4;

        for (let c = 0; c < cols; c++) {
          const x = c * CELL_W + CELL_W * 0.5;
          const nx = (c / cols) * 6.2;

          // 3 layered flowing trigonometric waves -> organic topographic ASCII contours
          const w1 = Math.sin(nx * 0.9 + t * 0.55 + Math.cos(ny * 0.7 - t * 0.35 + scrollPhase));
          const w2 = Math.cos((nx - ny * 0.65) * 1.15 - t * 0.38 + scrollPhase * 0.8);
          const w3 = Math.sin(Math.hypot(nx - 3.1, ny - 2.2) * 1.7 - t * 0.65);

          let field = (w1 * 0.42 + w2 * 0.36 + w3 * 0.22 + 1) * 0.5; // 0..1

          // subtle interactive ripple around cursor
          let pointerBoost = 0;
          if (pActive) {
            const dx = x - px;
            const dy = y - py;
            const dist = Math.hypot(dx, dy);
            if (dist < 220) {
              const falloff = 1 - dist / 220;
              const ripple = Math.sin(dist * 0.055 - t * 4.2) * 0.22 * falloff;
              field += ripple + falloff * 0.2;
              pointerBoost = falloff * falloff;
            }
          }

          // concentrate waves softly into flowing ridges rather than flat noise
          const ridge = Math.pow(Math.max(0, Math.min(1, field)), 1.65);
          if (ridge < 0.22 && pointerBoost < 0.08) continue;

          // edge framing vignette so ASCII breathes richly around the layout without fighting center copy
          const vx = (x / width - 0.5) * 2;
          const vy = (y / height - 0.5) * 2;
          const edgeMask = 0.48 + Math.min(0.62, (vx * vx + vy * vy) * 0.42);

          const alpha = Math.min(0.72, (ridge * 0.34 + pointerBoost * 0.36) * edgeMask * intensity);
          if (alpha < 0.03) continue;

          const glyphIdx = Math.min(
            ASCII_RAMP.length - 1,
            Math.floor(ridge * (ASCII_RAMP.length - 1))
          );
          let ch = ASCII_RAMP[glyphIdx];

          // sprinkle subtle shifting binary/code glints on occasional peaks
          const hash = ((c * 73856093) ^ (r * 19349663) ^ Math.floor(t * 2.2)) >>> 0;
          if (ridge > 0.78 && hash % 19 === 0) {
            ch = ASCII_ACCENTS[hash % ASCII_ACCENTS.length];
          }
          if (ch === " ") continue;

          if (pointerBoost > 0.25 || ridge > 0.82) {
            asciiCtx.fillStyle = `rgba(232, 212, 160, ${alpha.toFixed(3)})`;
          } else if (ridge > 0.54) {
            asciiCtx.fillStyle = `rgba(212, 175, 122, ${(alpha * 0.9).toFixed(3)})`;
          } else {
            asciiCtx.fillStyle = `rgba(168, 107, 61, ${(alpha * 0.82).toFixed(3)})`;
          }
          asciiCtx.fillText(ch, x, y);
        }
      }
      ctx.drawImage(asciiCanvas, 0, 0, width, height);
    };

    const drawConstellationArcs = (t: number, intensity: number) => {
      const baseDim = Math.max(width, height);
      const pxOffset = pointer.active ? (pointer.x / width - 0.5) * 26 : 0;
      const pyOffset = pointer.active ? (pointer.y / height - 0.5) * 18 : 0;

      // Primary celestial anchor: drifts slightly between hero-right and center-left on scroll
      const scrollNorm = Math.min(1, smoothScroll / Math.max(1, document.documentElement.scrollHeight - height));
      const cx = width * (0.64 - scrollNorm * 0.22) + pxOffset;
      const cy = height * (0.48 + Math.sin(scrollNorm * Math.PI) * 0.08) + pyOffset;

      const arcNodes: { x: number; y: number; size: number }[] = [];

      // Subtle central celestial glow at anchor
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, baseDim * 0.36);
      coreGlow.addColorStop(0, `rgba(212, 175, 122, ${(0.085 * intensity).toFixed(3)})`);
      coreGlow.addColorStop(0.45, `rgba(168, 107, 61, ${(0.03 * intensity).toFixed(3)})`);
      coreGlow.addColorStop(1, "rgba(18, 16, 14, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < arcs.length; i++) {
        const arc = arcs[i];
        const rx = baseDim * arc.radiusFactor;
        const ry = rx * arc.tilt;
        const axisRot = arc.angle + Math.sin(t * 0.05 + i) * 0.06 + smoothScroll * 0.00018 * arc.direction;
        const spin = t * arc.spinSpeed * arc.direction + smoothScroll * 0.00045 * arc.direction;

        // Draw sweeping ellipse track
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(axisRot);
        ctx.setLineDash(arc.dash);
        ctx.lineDashOffset = -t * 8 * arc.direction;
        ctx.strokeStyle = `rgba(212, 175, 122, ${(arc.strokeAlpha * intensity).toFixed(3)})`;
        ctx.lineWidth = arc.width;
        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Astrolabe degree ticks along selected arcs
        if (arc.ticks) {
          const tickCount = 72;
          ctx.strokeStyle = `rgba(232, 212, 160, ${(0.14 * intensity).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          for (let k = 0; k < tickCount; k++) {
            const a = (k / tickCount) * Math.PI * 2 + spin * 0.6;
            const major = k % 6 === 0;
            const inner = major ? 0.972 : 0.988;
            const outer = major ? 1.022 : 1.008;
            ctx.moveTo(Math.cos(a) * rx * inner, Math.sin(a) * ry * inner);
            ctx.lineTo(Math.cos(a) * rx * outer, Math.sin(a) * ry * outer);
          }
          ctx.stroke();
        }
        ctx.restore();

        // Comet pulse racing gracefully along each orbital arc
        const cometHead = arc.cometOffset + t * arc.cometSpeed * arc.direction;
        const tailSteps = 22;
        for (let s = 0; s < tailSteps; s++) {
          const frac = s / tailSteps;
          const a0 = cometHead - frac * 0.42 * arc.direction;
          const a1 = cometHead - ((s + 1) / tailSteps) * 0.42 * arc.direction;
          const p0 = pointOnEllipse(cx, cy, rx, ry, axisRot, a0);
          const p1 = pointOnEllipse(cx, cy, rx, ry, axisRot, a1);
          const alpha = (1 - frac) * (1 - frac) * 0.72 * intensity;
          ctx.strokeStyle = `rgba(232, 212, 160, ${alpha.toFixed(3)})`;
          ctx.lineWidth = (1 - frac) * 2.2 + 0.3;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        const headPos = pointOnEllipse(cx, cy, rx, ry, axisRot, cometHead);
        const headGlow = ctx.createRadialGradient(headPos.x, headPos.y, 0, headPos.x, headPos.y, 12);
        headGlow.addColorStop(0, `rgba(245, 236, 228, ${(0.9 * intensity).toFixed(3)})`);
        headGlow.addColorStop(0.35, `rgba(232, 212, 160, ${(0.45 * intensity).toFixed(3)})`);
        headGlow.addColorStop(1, "rgba(212, 175, 122, 0)");
        ctx.fillStyle = headGlow;
        ctx.beginPath();
        ctx.arc(headPos.x, headPos.y, 12, 0, Math.PI * 2);
        ctx.fill();

        // Constellation nodes anchored on the rotating arc
        for (let n = 0; n < arc.nodeCount; n++) {
          const theta = arc.nodeOffsets[n] + spin;
          const pos = pointOnEllipse(cx, cy, rx, ry, axisRot, theta);
          const size = arc.nodeSizes[n];
          arcNodes.push({ x: pos.x, y: pos.y, size });

          const twinkle = 0.65 + Math.sin(t * 1.4 + i * 2 + n * 1.7) * 0.35;
          ctx.fillStyle = `rgba(232, 212, 160, ${(0.18 * twinkle * intensity).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, size * 3.1, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(245, 236, 228, ${(0.78 * twinkle * intensity).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cross-arc constellation chords connecting adjacent rotating star nodes
      const maxChord = Math.min(230, baseDim * 0.21);
      ctx.lineWidth = 0.7;
      for (let i = 0; i < arcNodes.length; i++) {
        for (let j = i + 1; j < arcNodes.length; j++) {
          const dx = arcNodes[i].x - arcNodes[j].x;
          const dy = arcNodes[i].y - arcNodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < maxChord) {
            const a = (1 - d / maxChord) * 0.16 * intensity;
            ctx.strokeStyle = `rgba(212, 175, 122, ${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(arcNodes[i].x, arcNodes[i].y);
            ctx.lineTo(arcNodes[j].x, arcNodes[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const drawStarNetwork = (dt: number, t: number, intensity: number) => {
      const linkDist = width < 768 ? 115 : 165;
      const pointerDist = 210;

      // Move stars
      if (!reducedMotion) {
        for (const s of stars) {
          s.x += s.vx * dt * 60;
          s.y += s.vy * dt * 60;
          if (s.x < -20) s.x = width + 20;
          if (s.x > width + 20) s.x = -20;
          if (s.y < -20) s.y = height + 20;
          if (s.y > height + 20) s.y = -20;

          if (pointer.active) {
            const dx = pointer.x - s.x;
            const dy = pointer.y - s.y;
            const pd = Math.hypot(dx, dy);
            if (pd < pointerDist && pd > 1) {
              s.x += dx * 0.0028;
              s.y += dy * 0.0028;
            }
          }
        }
      }

      // Links between stars
      ctx.lineWidth = 0.85;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.22 * intensity;
            ctx.strokeStyle = `rgba(212, 175, 122, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const pd = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pd < pointerDist) {
            const alpha = (1 - pd / pointerDist) * 0.42 * intensity;
            ctx.strokeStyle = `rgba(232, 212, 160, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Star halos & cores
      for (const s of stars) {
        const pulse = 0.62 + Math.sin(t * s.speed + s.phase) * 0.38;
        ctx.fillStyle = s.accent
          ? `rgba(245, 236, 228, ${(0.22 * pulse * intensity).toFixed(3)})`
          : `rgba(212, 175, 122, ${(0.18 * pulse * intensity).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = s.accent
          ? `rgba(245, 236, 228, ${(0.88 * pulse * intensity).toFixed(3)})`
          : `rgba(232, 212, 160, ${(0.72 * pulse * intensity).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawMeteor = (dt: number, t: number, intensity: number) => {
      if (reducedMotion) return;
      if (!meteor && t >= nextMeteorAt) {
        const startX = width * (0.2 + Math.random() * 0.75);
        const startY = -20 + Math.random() * height * 0.25;
        const speed = 520 + Math.random() * 260;
        const angle = Math.PI * (0.68 + Math.random() * 0.14);
        meteor = {
          x: startX,
          y: startY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          maxLife: 0.95 + Math.random() * 0.5,
          len: 110 + Math.random() * 70,
        };
      }
      if (!meteor) return;
      meteor.x += meteor.vx * dt;
      meteor.y += meteor.vy * dt;
      meteor.life += dt;
      const p = meteor.life / meteor.maxLife;
      if (p >= 1 || meteor.x < -200 || meteor.y > height + 200) {
        meteor = null;
        nextMeteorAt = t + 5.5 + Math.random() * 5;
        return;
      }
      const fade = Math.sin(p * Math.PI);
      const norm = Math.hypot(meteor.vx, meteor.vy);
      const tx = meteor.x - (meteor.vx / norm) * meteor.len;
      const ty = meteor.y - (meteor.vy / norm) * meteor.len;
      const grad = ctx.createLinearGradient(meteor.x, meteor.y, tx, ty);
      grad.addColorStop(0, `rgba(245, 236, 228, ${(0.85 * fade * intensity).toFixed(3)})`);
      grad.addColorStop(0.28, `rgba(232, 212, 160, ${(0.45 * fade * intensity).toFixed(3)})`);
      grad.addColorStop(1, "rgba(212, 175, 122, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tx, ty);
      ctx.stroke();
    };

    const draw = (dt: number) => {
      smoothScroll += (scrollY - smoothScroll) * Math.min(1, dt * 6);
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 8);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 8);

      ctx.clearRect(0, 0, width, height);

      const m = modeRef.current;

      if (m === "ascii") {
        drawAsciiField(elapsed, 1.38);
        drawConstellationArcs(elapsed, 0.28);
      } else if (m === "arcs") {
        drawConstellationArcs(elapsed, 1.25);
        drawStarNetwork(dt, elapsed, 1.2);
        drawMeteor(dt, elapsed, 1.15);
      } else {
        // Hybrid: rich flowing ASCII lattice + sweeping rotating constellation arcs + stars
        drawAsciiField(elapsed, 0.92);
        drawConstellationArcs(elapsed, 1.0);
        drawStarNetwork(dt, elapsed, 0.92);
        drawMeteor(dt, elapsed, 1.0);
      }
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsed += dt;
      draw(dt);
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
      if (reducedMotion) draw(0.016);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotion = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stop();
        draw(0.016);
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
    if (reducedMotion) {
      draw(0.016);
    } else {
      start();
    }

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotion);
    };
  }, []);

  // Trigger instant repaint on mode switch when reduced motion is active
  useEffect(() => {
    const ev = new Event("scroll");
    window.dispatchEvent(ev);
  }, [mode]);

  return (
    <>
      {/* Atmospheric warm obsidian depth layers (PatternCraft-inspired radial pools) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 65% at 72% 24%, rgba(212,175,122,0.09) 0%, rgba(168,107,61,0.03) 40%, transparent 72%), radial-gradient(ellipse 70% 60% at 15% 78%, rgba(168,107,61,0.085) 0%, transparent 62%), radial-gradient(ellipse 60% 55% at 50% 50%, rgba(32,25,18,0.4) 0%, #0b0907 100%)",
        }}
      />

      {/* Live ASCII + rotating constellation arc canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* Subtle top-edge & bottom-edge vignette to ground header and footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,9,7,0.52) 0%, transparent 16%, transparent 86%, rgba(11,9,7,0.58) 100%)",
        }}
      />

      {/* Discreet interactive backdrop mode switcher */}
      <div
        role="group"
        aria-label="Background visual mode"
        className="fixed bottom-4 right-4 z-40 hidden items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl transition-opacity duration-300 sm:flex opacity-75 hover:opacity-100"
        style={{
          background: "rgba(15, 13, 11, 0.72)",
          borderColor: "rgba(212, 175, 122, 0.24)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.5)",
        }}
      >
        {MODES.map(({ id, label, Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(id)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-all duration-300 ${
                active
                  ? "text-[#0f0d0b]"
                  : "text-[#c4bcae]/75 hover:text-[#e8d4a0]"
              }`}
              style={
                active
                  ? {
                      background: "linear-gradient(135deg, #e8d4a0 0%, #d4af7a 100%)",
                      boxShadow: "0 2px 10px rgba(212, 175, 122, 0.35)",
                    }
                  : undefined
              }
            >
              <Icon className="h-3 w-3" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}
