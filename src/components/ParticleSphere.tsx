import { useEffect, useRef } from "react";
import { useTheme } from "../lib/ThemeContext";

/**
 * Refined, calm 3D Hero Rotator behind the signature UNC card.
 * Automatically adapts to the active UI theme.
 * - "globe": Minimal rotating Fibonacci globe, subtle meridians, 2 calm tilted orbital rings
 * - "orb":   Serene glowing plasma sphere with 3 slow gyroscopic rings
 * - "ascii": Clean Lambertian-shaded rotating 3D ASCII sphere
 */

export type RotatorMode = "globe" | "orb" | "ascii";

type Props = {
  className?: string;
  mode?: RotatorMode;
};

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface GlobePoint {
  x: number;
  y: number;
  z: number;
  continent: number;
  phase: number;
}

interface OrbitSpec {
  rx: number;
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  speed: number;
  satPhase: number;
  alpha: number;
}

const ASCII_CHARS = " .:-=+*#%@";

function buildGlobePoints(count: number): GlobePoint[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pts: GlobePoint[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const x = Math.cos(theta) * ring;
    const z = Math.sin(theta) * ring;
    const h =
      Math.sin(x * 3.1 + 0.4) * Math.cos(y * 2.8 - 0.2) * Math.sin(z * 2.9 + 0.8) +
      Math.cos(x * 5.2 - z * 4.1) * 0.32 +
      Math.sin(y * 4.7 + x * 2.1) * 0.2;
    pts.push({ x, y, z, continent: h, phase: (i * 0.37) % (Math.PI * 2) });
  }
  return pts;
}

function rotate3D(p: Vec3, ax: number, ay: number, az = 0): Vec3 {
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  let x = p.x * cy - p.z * sy;
  let z = p.x * sy + p.z * cy;
  let y = p.y;

  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  y = y1;
  z = z1;

  if (az !== 0) {
    const cz = Math.cos(az);
    const sz = Math.sin(az);
    const x2 = x * cz - y * sz;
    const y2 = x * sz + y * cz;
    x = x2;
    y = y2;
  }
  return { x, y, z };
}

function project(p: Vec3, cx: number, cy: number, radius: number) {
  const cam = 3.2;
  const scale = cam / (cam - p.z);
  return {
    x: cx + p.x * radius * scale,
    y: cy + p.y * radius * scale,
    depth: (p.z + 1) * 0.5,
    z: p.z,
  };
}

export default function ParticleSphere({ className = "", mode = "globe" }: Props) {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderRef = useRef<(() => void) | null>(null);
  const modeRef = useRef<RotatorMode>(mode);
  const themeRef = useRef(theme);
  modeRef.current = mode;
  themeRef.current = theme;

  useEffect(() => {
    renderRef.current?.();
  }, [mode, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const points = buildGlobePoints(480);
    const asciiSamples = buildGlobePoints(380);
    const orbits: OrbitSpec[] = [
      { rx: 1.22, tiltX: 1.18, tiltY: 0.22, tiltZ: -0.28, speed: 0.32, satPhase: 0.4, alpha: 0.3 },
      { rx: 1.36, tiltX: 0.56, tiltY: -0.52, tiltZ: 0.42, speed: -0.22, satPhase: 2.8, alpha: 0.2 },
    ];

    let width = 1;
    let height = 1;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let elapsed = 0;
    let lastNow = performance.now();
    let raf = 0;
    let visible = true;

    const pointer = { rx: 0, ry: 0, trx: 0, try: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) render();
    };

    const drawAtmosphere = (cx: number, cy: number, radius: number, boost = 1) => {
      const th = themeRef.current;
      const outer = ctx.createRadialGradient(cx, cy, radius * 0.22, cx, cy, radius * 1.78);
      outer.addColorStop(0, `rgba(${th.lightRgb}, ${(0.12 * boost).toFixed(3)})`);
      outer.addColorStop(0.45, `rgba(${th.accentRgb}, ${(0.07 * boost).toFixed(3)})`);
      outer.addColorStop(0.76, `rgba(${th.deepRgb}, ${(0.025 * boost).toFixed(3)})`);
      outer.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.78, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawOuterRing = (cx: number, cy: number, radius: number, t: number) => {
      const th = themeRef.current;
      const outerR = radius * 1.38;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = `rgba(${th.accentRgb}, 0.12)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle minimal cardinal ticks only
      ctx.strokeStyle = `rgba(${th.lightRgb}, 0.22)`;
      ctx.beginPath();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + t * 0.025;
        const major = i % 6 === 0;
        const len = major ? 7 : 3;
        ctx.moveTo(Math.cos(a) * (outerR - len * 0.5), Math.sin(a) * (outerR - len * 0.5));
        ctx.lineTo(Math.cos(a) * (outerR + len * 0.5), Math.sin(a) * (outerR + len * 0.5));
      }
      ctx.stroke();
      ctx.restore();
    };

    const drawOrbitRings = (
      cx: number,
      cy: number,
      radius: number,
      t: number,
      side: "back" | "front"
    ) => {
      const th = themeRef.current;
      const steps = 80;
      for (const orb of orbits) {
        const or = radius * orb.rx;
        const baseTiltX = orb.tiltX + pointer.rx * 0.25;
        const baseTiltY = orb.tiltY + t * 0.04 + pointer.ry * 0.25;

        ctx.lineWidth = side === "front" ? 1 : 0.7;
        for (let i = 0; i < steps; i++) {
          const a0 = (i / steps) * Math.PI * 2;
          const a1 = ((i + 1) / steps) * Math.PI * 2;
          const p0 = rotate3D({ x: Math.cos(a0), y: 0, z: Math.sin(a0) }, baseTiltX, baseTiltY, orb.tiltZ);
          const p1 = rotate3D({ x: Math.cos(a1), y: 0, z: Math.sin(a1) }, baseTiltX, baseTiltY, orb.tiltZ);
          const isFront = (p0.z + p1.z) * 0.5 >= 0;
          if ((side === "front") !== isFront) continue;

          const s0 = project(p0, cx, cy, or);
          const s1 = project(p1, cx, cy, or);
          const alpha = isFront ? orb.alpha * (0.65 + s0.depth * 0.4) : orb.alpha * 0.28;
          ctx.strokeStyle = `rgba(${th.lightRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
        }

        // Single calm orbiting node per ring
        const headA = orb.satPhase + t * orb.speed;
        const head3 = rotate3D(
          { x: Math.cos(headA), y: 0, z: Math.sin(headA) },
          baseTiltX,
          baseTiltY,
          orb.tiltZ
        );
        if ((side === "front") !== (head3.z >= 0)) continue;

        const hp = project(head3, cx, cy, or);
        const haloR = side === "front" ? 8 : 5;
        const glow = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, haloR);
        glow.addColorStop(0, `rgba(${th.lightRgb}, ${side === "front" ? "0.7" : "0.35"})`);
        glow.addColorStop(1, `rgba(${th.accentRgb}, 0)`);
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${th.lightRgb}, ${side === "front" ? "0.9" : "0.45"})`;
        ctx.beginPath();
        ctx.arc(hp.x, hp.y, side === "front" ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawGlobeMode = (cx: number, cy: number, radius: number, t: number) => {
      const th = themeRef.current;
      const spinY = t * 0.16 + pointer.ry * 0.7;
      const tiltX = 0.3 + pointer.rx * 0.5;

      drawAtmosphere(cx, cy, radius, 0.9);
      drawOuterRing(cx, cy, radius, t);
      drawOrbitRings(cx, cy, radius, t, "back");

      // Minimal wireframe (equator + 2 tropics + 4 sparse meridians)
      const drawWire = (isFrontPass: boolean) => {
        ctx.lineWidth = isFrontPass ? 0.75 : 0.5;
        const lats = [-0.45, 0, 0.45];
        for (const lat of lats) {
          const rr = Math.sqrt(Math.max(0, 1 - lat * lat));
          const segs = 48;
          for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 1) / segs) * Math.PI * 2;
            const p0 = rotate3D({ x: Math.cos(a0) * rr, y: lat, z: Math.sin(a0) * rr }, tiltX, spinY, -0.14);
            const p1 = rotate3D({ x: Math.cos(a1) * rr, y: lat, z: Math.sin(a1) * rr }, tiltX, spinY, -0.14);
            const front = (p0.z + p1.z) * 0.5 >= 0;
            if (front !== isFrontPass) continue;
            const s0 = project(p0, cx, cy, radius);
            const s1 = project(p1, cx, cy, radius);
            const alpha = (front ? 0.12 + s0.depth * 0.1 : 0.04) * (lat === 0 ? 1.4 : 1);
            ctx.strokeStyle = `rgba(${th.accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(s0.x, s0.y);
            ctx.lineTo(s1.x, s1.y);
            ctx.stroke();
          }
        }
        const lons = 4;
        for (let l = 0; l < lons; l++) {
          const lon = (l / lons) * Math.PI * 2;
          const segs = 36;
          for (let i = 0; i < segs; i++) {
            const b0 = -Math.PI / 2 + (i / segs) * Math.PI;
            const b1 = -Math.PI / 2 + ((i + 1) / segs) * Math.PI;
            const p0 = rotate3D(
              { x: Math.cos(b0) * Math.cos(lon), y: Math.sin(b0), z: Math.cos(b0) * Math.sin(lon) },
              tiltX,
              spinY,
              -0.14
            );
            const p1 = rotate3D(
              { x: Math.cos(b1) * Math.cos(lon), y: Math.sin(b1), z: Math.cos(b1) * Math.sin(lon) },
              tiltX,
              spinY,
              -0.14
            );
            const front = (p0.z + p1.z) * 0.5 >= 0;
            if (front !== isFrontPass) continue;
            const s0 = project(p0, cx, cy, radius);
            const s1 = project(p1, cx, cy, radius);
            const alpha = front ? 0.1 + s0.depth * 0.09 : 0.035;
            ctx.strokeStyle = `rgba(${th.accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(s0.x, s0.y);
            ctx.lineTo(s1.x, s1.y);
            ctx.stroke();
          }
        }
      };

      drawWire(false);

      const projected = points
        .map((pt) => {
          const r = rotate3D(pt, tiltX, spinY, -0.14);
          return { s: project(r, cx, cy, radius), pt };
        })
        .sort((a, b) => a.s.z - b.s.z);

      for (const { s, pt } of projected) {
        const land = pt.continent > 0.06;
        if (!land && s.depth < 0.55) continue;
        const size = land ? 0.8 + s.depth * 1.4 : 0.5 + s.depth * 0.55;
        const alpha = land ? 0.14 + s.depth * 0.48 : 0.06 + s.depth * 0.12;
        ctx.fillStyle =
          s.depth > 0.78 && land
            ? `rgba(${th.lightRgb}, ${alpha.toFixed(3)})`
            : land
              ? `rgba(${th.accentRgb}, ${alpha.toFixed(3)})`
              : `rgba(${th.deepRgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      drawWire(true);
      drawOrbitRings(cx, cy, radius, t, "front");
    };

    const drawOrbMode = (cx: number, cy: number, radius: number, t: number) => {
      const th = themeRef.current;
      const pulse = 1 + Math.sin(t * 0.9) * 0.025;
      drawAtmosphere(cx, cy, radius * pulse, 1.15);
      drawOuterRing(cx, cy, radius, t);

      // Serene translucent plasma core
      const orbR = radius * 0.9 * pulse;
      const coreGrad = ctx.createRadialGradient(
        cx - orbR * 0.2 + Math.sin(t * 0.5) * 10,
        cy - orbR * 0.22 + Math.cos(t * 0.4) * 8,
        orbR * 0.08,
        cx,
        cy,
        orbR
      );
      coreGrad.addColorStop(0, `rgba(${th.lightRgb}, 0.26)`);
      coreGrad.addColorStop(0.35, `rgba(${th.accentRgb}, 0.16)`);
      coreGrad.addColorStop(0.75, `rgba(${th.deepRgb}, 0.11)`);
      coreGrad.addColorStop(0.95, `rgba(${th.accentRgb}, 0.2)`);
      coreGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.fill();

      // 3 calm thin gyroscopic rings
      for (let r = 0; r < 3; r++) {
        const ax = t * (0.14 + r * 0.03) + r * 0.72 + pointer.rx * 0.45;
        const ay = t * (0.18 - r * 0.025) + r * 1.1 + pointer.ry * 0.45;
        const az = r * 0.5;
        const rr = radius * (0.94 + r * 0.15);
        const segs = 72;

        ctx.lineWidth = r === 0 ? 1.25 : 0.9;
        for (let i = 0; i < segs; i++) {
          const a0 = (i / segs) * Math.PI * 2;
          const a1 = ((i + 1) / segs) * Math.PI * 2;
          const p0 = rotate3D({ x: Math.cos(a0), y: 0, z: Math.sin(a0) }, ax, ay, az);
          const p1 = rotate3D({ x: Math.cos(a1), y: 0, z: Math.sin(a1) }, ax, ay, az);
          const s0 = project(p0, cx, cy, rr);
          const s1 = project(p1, cx, cy, rr);
          const alpha = 0.08 + s0.depth * 0.34;
          ctx.strokeStyle =
            s0.depth > 0.65
              ? `rgba(${th.lightRgb}, ${alpha.toFixed(3)})`
              : `rgba(${th.accentRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
        }
      }
    };

    const drawAsciiSphereMode = (cx: number, cy: number, radius: number, t: number) => {
      const th = themeRef.current;
      const spinY = t * 0.22 + pointer.ry * 0.7;
      const tiltX = 0.26 + pointer.rx * 0.45;

      drawAtmosphere(cx, cy, radius, 0.85);
      drawOuterRing(cx, cy, radius, t);

      const lx = -0.45;
      const ly = -0.5;
      const lz = 0.74;

      const sorted = asciiSamples
        .map((pt) => {
          const r = rotate3D(pt, tiltX, spinY, -0.08);
          return { r, s: project(r, cx, cy, radius * 1.04), pt };
        })
        .sort((a, b) => a.s.z - b.s.z);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const { r, s, pt } of sorted) {
        const dot = Math.max(0, r.x * lx + r.y * ly + r.z * lz);
        const rim = Math.pow(1 - Math.max(0, r.z), 1.8) * 0.35;
        const land = pt.continent > -0.02 ? 1 : 0.42;
        const luma = Math.min(1, (dot * 0.8 + rim * 0.45 + 0.14) * land);
        const idx = Math.max(1, Math.min(ASCII_CHARS.length - 1, Math.floor(luma * (ASCII_CHARS.length - 1))));
        const glyph = ASCII_CHARS[idx];
        const fontSize = Math.round(7.5 + s.depth * 5);
        ctx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

        const alpha = (0.1 + s.depth * 0.56) * (0.45 + luma * 0.55);
        ctx.fillStyle =
          luma > 0.72 && s.depth > 0.6
            ? `rgba(${th.lightRgb}, ${alpha.toFixed(3)})`
            : luma > 0.4
              ? `rgba(${th.accentRgb}, ${alpha.toFixed(3)})`
              : `rgba(${th.deepRgb}, ${alpha.toFixed(3)})`;
        ctx.fillText(glyph, s.x, s.y);
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.31;

      const m = modeRef.current;
      if (m === "orb") {
        drawOrbMode(cx, cy, radius, elapsed);
      } else if (m === "ascii") {
        drawAsciiSphereMode(cx, cy, radius, elapsed);
      } else {
        drawGlobeMode(cx, cy, radius, elapsed);
      }
    };
    renderRef.current = render;

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
      lastNow = now;
      elapsed += dt;
      pointer.rx += (pointer.trx - pointer.rx) * Math.min(1, dt * 5);
      pointer.ry += (pointer.try - pointer.ry) * Math.min(1, dt * 5);
      render();
      if (visible && !document.hidden && !reducedMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    const start = () => {
      if (raf || !visible || document.hidden || reducedMotion) return;
      lastNow = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - (rect.left + rect.width * 0.5)) / Math.max(1, window.innerWidth * 0.5);
      const ny = (e.clientY - (rect.top + rect.height * 0.5)) / Math.max(1, window.innerHeight * 0.5);
      pointer.trx = Math.max(-0.4, Math.min(0.4, ny * 0.35));
      pointer.try = Math.max(-0.5, Math.min(0.5, nx * 0.45));
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    const onMotion = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stop();
        render();
      } else {
        start();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
      if (visible) start();
      else stop();
    });

    resizeObserver.observe(canvas);
    intersectionObserver.observe(canvas);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotion);

    resize();
    if (!reducedMotion) start();

    return () => {
      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotion);
      renderRef.current = null;
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" role="presentation" />;
}
