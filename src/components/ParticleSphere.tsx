import { useEffect, useRef } from "react";

/**
 * Interactive 3D Hero Rotator behind the signature UNC card.
 * Supports 3 real-time rotating modes:
 * - "globe": Rotating 3D Fibonacci particle globe with meridian arcs, astrolabe ticks,
 *            tilted orbital rings & luminous comet satellites (inspired by ThreeUI orbital-sphere)
 * - "orb":   Volumetric amber energy orb with rotating 3D gyroscopic gimbal ribbons & plasma rings
 *            (inspired by ThreeUI energy-orb)
 * - "ascii": Live 3D shaded rotating ASCII sphere with Lambertian specular highlights
 *            (inspired by Craftwork ascii-effect & SmoothUI ascii-render)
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
  continent: number; // harmonic landmass weighting for readable planetary rotation
  phase: number;
}

interface OrbitSpec {
  rx: number; // fraction of sphere radius
  tiltX: number;
  tiltY: number;
  tiltZ: number;
  speed: number;
  satCount: number;
  satPhase: number;
  dashed: boolean;
  alpha: number;
}

const ASCII_CHARS = " .:-=+*#%@";

function buildGlobePoints(count = 720): GlobePoint[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const pts: GlobePoint[] = [];
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    const x = Math.cos(theta) * ring;
    const z = Math.sin(theta) * ring;
    // Organic 3D harmonic field gives glowing continents + crisp ocean gaps while spinning
    const h =
      Math.sin(x * 3.1 + 0.4) * Math.cos(y * 2.8 - 0.2) * Math.sin(z * 2.9 + 0.8) +
      Math.cos(x * 5.2 - z * 4.1) * 0.32 +
      Math.sin(y * 4.7 + x * 2.1) * 0.2;
    pts.push({
      x,
      y,
      z,
      continent: h,
      phase: (i * 0.37) % (Math.PI * 2),
    });
  }
  return pts;
}

function rotate3D(p: Vec3, ax: number, ay: number, az = 0): Vec3 {
  // Rotate around Y
  const cy = Math.cos(ay);
  const sy = Math.sin(ay);
  let x = p.x * cy - p.z * sy;
  let z = p.x * sy + p.z * cy;
  let y = p.y;

  // Rotate around X
  const cx = Math.cos(ax);
  const sx = Math.sin(ax);
  const y1 = y * cx - z * sx;
  const z1 = y * sx + z * cx;
  y = y1;
  z = z1;

  // Rotate around Z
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
  const cam = 3.15;
  const scale = cam / (cam - p.z);
  return {
    x: cx + p.x * radius * scale,
    y: cy + p.y * radius * scale,
    scale,
    depth: (p.z + 1) * 0.5, // 0 back .. 1 front
    z: p.z,
  };
}

export default function ParticleSphere({ className = "", mode = "globe" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderRef = useRef<(() => void) | null>(null);
  const modeRef = useRef<RotatorMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    renderRef.current?.();
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    const points = buildGlobePoints(760);
    const asciiSamples = buildGlobePoints(540);
    const orbits: OrbitSpec[] = [
      {
        rx: 1.2,
        tiltX: 1.18,
        tiltY: 0.25,
        tiltZ: -0.32,
        speed: 0.62,
        satCount: 2,
        satPhase: 0.2,
        dashed: false,
        alpha: 0.44,
      },
      {
        rx: 1.34,
        tiltX: 0.52,
        tiltY: -0.58,
        tiltZ: 0.48,
        speed: -0.44,
        satCount: 1,
        satPhase: 2.1,
        dashed: true,
        alpha: 0.36,
      },
      {
        rx: 1.44,
        tiltX: 1.42,
        tiltY: 0.42,
        tiltZ: 0.14,
        speed: 0.28,
        satCount: 3,
        satPhase: 4.3,
        dashed: false,
        alpha: 0.26,
      },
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
      // Soft wide aura
      const outer = ctx.createRadialGradient(cx, cy, radius * 0.25, cx, cy, radius * 1.95);
      outer.addColorStop(0, `rgba(232, 212, 160, ${(0.18 * boost).toFixed(3)})`);
      outer.addColorStop(0.38, `rgba(212, 175, 122, ${(0.11 * boost).toFixed(3)})`);
      outer.addColorStop(0.68, `rgba(168, 107, 61, ${(0.045 * boost).toFixed(3)})`);
      outer.addColorStop(1, "rgba(18, 16, 14, 0)");
      ctx.fillStyle = outer;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.95, 0, Math.PI * 2);
      ctx.fill();

      // Subtle rim glow circle for spherical mass
      const rim = ctx.createRadialGradient(cx, cy, radius * 0.78, cx, cy, radius * 1.05);
      rim.addColorStop(0, "rgba(212, 175, 122, 0)");
      rim.addColorStop(0.7, `rgba(212, 175, 122, ${(0.14 * boost).toFixed(3)})`);
      rim.addColorStop(1, "rgba(232, 212, 160, 0)");
      ctx.fillStyle = rim;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.05, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawAstrolabeFrame = (cx: number, cy: number, r: number, t: number) => {
      ctx.save();
      ctx.translate(cx, cy);

      // Slow rotating degree ring
      const outerR = r * 1.4;
      ctx.strokeStyle = "rgba(212, 175, 122, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Crisp degree ticks
      const ticks = 96;
      ctx.strokeStyle = "rgba(232, 212, 160, 0.22)";
      ctx.beginPath();
      for (let i = 0; i < ticks; i++) {
        const a = (i / ticks) * Math.PI * 2 + t * 0.04;
        const major = i % 8 === 0;
        const mid = i % 4 === 0;
        const len = major ? 9 : mid ? 5 : 2.5;
        ctx.moveTo(Math.cos(a) * (outerR - len * 0.4), Math.sin(a) * (outerR - len * 0.4));
        ctx.lineTo(Math.cos(a) * (outerR + len * 0.6), Math.sin(a) * (outerR + len * 0.6));
      }
      ctx.stroke();

      // Cardinal cross-arc brackets
      const arcR = outerR + 12;
      ctx.strokeStyle = "rgba(232, 212, 160, 0.34)";
      ctx.lineWidth = 1.4;
      for (let q = 0; q < 4; q++) {
        const start = q * (Math.PI / 2) - t * 0.03 - 0.16;
        ctx.beginPath();
        ctx.arc(0, 0, arcR, start, start + 0.32);
        ctx.stroke();
      }

      // Faint geographic coordinate labels rotating softly on the outer dial
      ctx.font = '500 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.fillStyle = "rgba(212, 175, 122, 0.46)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const labels = ["000°", "090°", "180°", "270°"];
      const labelDist = outerR + Math.max(14, r * 0.1);
      for (let q = 0; q < 4; q++) {
        const a = q * (Math.PI / 2) + t * 0.04 - Math.PI / 2;
        const lx = Math.cos(a) * labelDist;
        const ly = Math.sin(a) * labelDist;
        ctx.fillText(labels[q], lx, ly);
      }

      ctx.restore();
    };

    const drawOrbitRings = (
      cx: number,
      cy: number,
      radius: number,
      t: number,
      side: "back" | "front"
    ) => {
      const steps = 96;
      for (const orb of orbits) {
        const or = radius * orb.rx;
        const baseTiltX = orb.tiltX + pointer.rx * 0.35;
        const baseTiltY = orb.tiltY + t * 0.07 + pointer.ry * 0.35;

        ctx.lineWidth = side === "front" ? 1.25 : 0.85;
        ctx.setLineDash(orb.dashed ? [5, 7] : []);

        // Draw curved segments clipped to back (z < 0) or front (z >= 0) hemisphere
        for (let i = 0; i < steps; i++) {
          const a0 = (i / steps) * Math.PI * 2;
          const a1 = ((i + 1) / steps) * Math.PI * 2;
          const p0 = rotate3D({ x: Math.cos(a0), y: 0, z: Math.sin(a0) }, baseTiltX, baseTiltY, orb.tiltZ);
          const p1 = rotate3D({ x: Math.cos(a1), y: 0, z: Math.sin(a1) }, baseTiltX, baseTiltY, orb.tiltZ);
          const isFront = (p0.z + p1.z) * 0.5 >= 0;
          if ((side === "front") !== isFront) continue;

          const s0 = project(p0, cx, cy, or);
          const s1 = project(p1, cx, cy, or);
          const alpha = isFront ? orb.alpha * (0.65 + s0.depth * 0.55) : orb.alpha * 0.32;
          ctx.strokeStyle = `rgba(232, 212, 160, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
        }
        ctx.setLineDash([]);

        // Orbiting luminous satellites with comet trails
        for (let k = 0; k < orb.satCount; k++) {
          const headA = orb.satPhase + t * orb.speed + (k / orb.satCount) * Math.PI * 2;
          const dir = orb.speed >= 0 ? 1 : -1;
          const head3 = rotate3D(
            { x: Math.cos(headA), y: 0, z: Math.sin(headA) },
            baseTiltX,
            baseTiltY,
            orb.tiltZ
          );
          if ((side === "front") !== (head3.z >= 0)) continue;

          // Comet tail
          for (let s = 0; s < 14; s++) {
            const f = s / 14;
            const ta0 = headA - f * 0.55 * dir;
            const ta1 = headA - ((s + 1) / 14) * 0.55 * dir;
            const tp0 = rotate3D({ x: Math.cos(ta0), y: 0, z: Math.sin(ta0) }, baseTiltX, baseTiltY, orb.tiltZ);
            const tp1 = rotate3D({ x: Math.cos(ta1), y: 0, z: Math.sin(ta1) }, baseTiltX, baseTiltY, orb.tiltZ);
            const sp0 = project(tp0, cx, cy, or);
            const sp1 = project(tp1, cx, cy, or);
            const a = (1 - f) * (1 - f) * (side === "front" ? 0.9 : 0.38);
            ctx.strokeStyle = `rgba(245, 236, 228, ${a.toFixed(3)})`;
            ctx.lineWidth = (1 - f) * 2.4 + 0.4;
            ctx.beginPath();
            ctx.moveTo(sp0.x, sp0.y);
            ctx.lineTo(sp1.x, sp1.y);
            ctx.stroke();
          }

          // Glowing head halo + crisp core
          const hp = project(head3, cx, cy, or);
          const haloR = side === "front" ? 13 : 8;
          const glow = ctx.createRadialGradient(hp.x, hp.y, 0, hp.x, hp.y, haloR);
          glow.addColorStop(0, side === "front" ? "rgba(255, 248, 230, 0.95)" : "rgba(232, 212, 160, 0.5)");
          glow.addColorStop(0.35, side === "front" ? "rgba(212, 175, 122, 0.55)" : "rgba(168, 107, 61, 0.25)");
          glow.addColorStop(1, "rgba(212, 175, 122, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(hp.x, hp.y, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fff8e8";
          ctx.beginPath();
          ctx.arc(hp.x, hp.y, side === "front" ? 2.5 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawGlobeMode = (cx: number, cy: number, radius: number, t: number) => {
      const spinY = t * 0.28 + pointer.ry * 0.9;
      const tiltX = 0.34 + pointer.rx * 0.65;

      drawAtmosphere(cx, cy, radius, 1.05);
      drawAstrolabeFrame(cx, cy, radius, t);
      drawOrbitRings(cx, cy, radius, t, "back");

      // Meridian & latitude wireframe
      const drawWire = (isFrontPass: boolean) => {
        ctx.lineWidth = isFrontPass ? 0.85 : 0.6;
        // Latitudes
        const lats = [-0.6, -0.3, 0, 0.3, 0.6];
        for (const lat of lats) {
          const rr = Math.sqrt(Math.max(0, 1 - lat * lat));
          const segs = 56;
          for (let i = 0; i < segs; i++) {
            const a0 = (i / segs) * Math.PI * 2;
            const a1 = ((i + 1) / segs) * Math.PI * 2;
            const p0 = rotate3D({ x: Math.cos(a0) * rr, y: lat, z: Math.sin(a0) * rr }, tiltX, spinY, -0.18);
            const p1 = rotate3D({ x: Math.cos(a1) * rr, y: lat, z: Math.sin(a1) * rr }, tiltX, spinY, -0.18);
            const front = (p0.z + p1.z) * 0.5 >= 0;
            if (front !== isFrontPass) continue;
            const s0 = project(p0, cx, cy, radius);
            const s1 = project(p1, cx, cy, radius);
            const eqBoost = lat === 0 ? 1.55 : 1;
            const alpha = (front ? 0.16 + s0.depth * 0.18 : 0.06) * eqBoost;
            ctx.strokeStyle = `rgba(212, 175, 122, ${Math.min(0.45, alpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(s0.x, s0.y);
            ctx.lineTo(s1.x, s1.y);
            ctx.stroke();
          }
        }
        // Longitudes
        const lons = 8;
        for (let l = 0; l < lons; l++) {
          const lon = (l / lons) * Math.PI * 2;
          const segs = 40;
          for (let i = 0; i < segs; i++) {
            const b0 = -Math.PI / 2 + (i / segs) * Math.PI;
            const b1 = -Math.PI / 2 + ((i + 1) / segs) * Math.PI;
            const p0 = rotate3D(
              { x: Math.cos(b0) * Math.cos(lon), y: Math.sin(b0), z: Math.cos(b0) * Math.sin(lon) },
              tiltX,
              spinY,
              -0.18
            );
            const p1 = rotate3D(
              { x: Math.cos(b1) * Math.cos(lon), y: Math.sin(b1), z: Math.cos(b1) * Math.sin(lon) },
              tiltX,
              spinY,
              -0.18
            );
            const front = (p0.z + p1.z) * 0.5 >= 0;
            if (front !== isFrontPass) continue;
            const s0 = project(p0, cx, cy, radius);
            const s1 = project(p1, cx, cy, radius);
            const alpha = front ? 0.14 + s0.depth * 0.16 : 0.05;
            ctx.strokeStyle = `rgba(212, 175, 122, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(s0.x, s0.y);
            ctx.lineTo(s1.x, s1.y);
            ctx.stroke();
          }
        }
      };

      drawWire(false);

      // Depth-sorted rotating Fibonacci particle globe with landmass brightness modulation
      const projected = points
        .map((pt) => {
          const r = rotate3D(pt, tiltX, spinY, -0.18);
          const s = project(r, cx, cy, radius);
          return { s, pt };
        })
        .sort((a, b) => a.s.z - b.s.z);

      for (const { s, pt } of projected) {
        const land = pt.continent > 0.02;
        const twinkle = 0.8 + Math.sin(t * 2.1 + pt.phase) * 0.2;
        if (!land && s.depth < 0.45) continue;

        const baseSize = land ? 0.85 + s.depth * 1.95 : 0.55 + s.depth * 0.7;
        const alpha = (land ? 0.18 + s.depth * 0.72 : 0.08 + s.depth * 0.22) * twinkle;

        if (land && s.depth > 0.72) {
          ctx.fillStyle = `rgba(232, 212, 160, ${(alpha * 0.35).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, baseSize * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle =
          s.depth > 0.76
            ? `rgba(245, 236, 228, ${alpha.toFixed(3)})`
            : land
              ? `rgba(212, 175, 122, ${alpha.toFixed(3)})`
              : `rgba(168, 107, 61, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, baseSize, 0, Math.PI * 2);
        ctx.fill();
      }

      drawWire(true);
      drawOrbitRings(cx, cy, radius, t, "front");
    };

    const drawOrbMode = (cx: number, cy: number, radius: number, t: number) => {
      const pulse = 1 + Math.sin(t * 1.4) * 0.04;
      drawAtmosphere(cx, cy, radius * pulse, 1.45);
      drawAstrolabeFrame(cx, cy, radius * 1.02, t * 1.35);

      // Expanding harmonic wave rings
      for (let w = 0; w < 3; w++) {
        const prog = (t * 0.28 + w / 3) % 1;
        const wr = radius * (0.95 + prog * 0.75);
        const alpha = (1 - prog) * 0.26;
        ctx.strokeStyle = `rgba(232, 212, 160, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(cx, cy, wr, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Inner luminous layered plasma sphere (ThreeUI energy-orb aesthetic)
      const orbR = radius * 0.92 * pulse;
      const coreGrad = ctx.createRadialGradient(
        cx - orbR * 0.22 + Math.sin(t * 0.7) * 14,
        cy - orbR * 0.24 + Math.cos(t * 0.6) * 10,
        orbR * 0.05,
        cx,
        cy,
        orbR
      );
      coreGrad.addColorStop(0, "rgba(255, 244, 214, 0.42)");
      coreGrad.addColorStop(0.28, "rgba(232, 212, 160, 0.28)");
      coreGrad.addColorStop(0.62, "rgba(168, 107, 61, 0.22)");
      coreGrad.addColorStop(0.92, "rgba(212, 175, 122, 0.34)");
      coreGrad.addColorStop(1, "rgba(212, 175, 122, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, orbR, 0, Math.PI * 2);
      ctx.fill();

      // Rotating 3D gyroscopic glowing ribbons
      const ribbonCount = 7;
      for (let r = 0; r < ribbonCount; r++) {
        const ax = t * (0.28 + r * 0.05) + r * 0.55 + pointer.rx * 0.7;
        const ay = t * (0.36 - r * 0.04) + r * 0.92 + pointer.ry * 0.7;
        const az = r * 0.44;
        const rr = radius * (0.86 + (r % 3) * 0.22);
        const segs = 72;

        ctx.lineWidth = r < 3 ? 1.8 : 1.1;
        for (let i = 0; i < segs; i++) {
          const a0 = (i / segs) * Math.PI * 2;
          const a1 = ((i + 1) / segs) * Math.PI * 2;
          const wobble0 = Math.sin(a0 * 3 + t * 2.1 + r) * 0.08;
          const wobble1 = Math.sin(a1 * 3 + t * 2.1 + r) * 0.08;
          const p0 = rotate3D(
            { x: Math.cos(a0) * (1 + wobble0), y: Math.sin(a0) * 0.14, z: Math.sin(a0) * (1 + wobble0) },
            ax,
            ay,
            az
          );
          const p1 = rotate3D(
            { x: Math.cos(a1) * (1 + wobble1), y: Math.sin(a1) * 0.14, z: Math.sin(a1) * (1 + wobble1) },
            ax,
            ay,
            az
          );
          const s0 = project(p0, cx, cy, rr);
          const s1 = project(p1, cx, cy, rr);
          const shimmer = 0.5 + 0.5 * Math.sin(a0 * 2 - t * 2.4 + r);
          const alpha = (0.14 + s0.depth * 0.52) * (0.55 + shimmer * 0.45);
          ctx.strokeStyle =
            shimmer > 0.72 && s0.depth > 0.55
              ? `rgba(245, 236, 228, ${alpha.toFixed(3)})`
              : `rgba(212, 175, 122, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.stroke();
        }
      }

      drawOrbitRings(cx, cy, radius * 1.04, t * 1.25, "front");
    };

    const drawAsciiSphereMode = (cx: number, cy: number, radius: number, t: number) => {
      const spinY = t * 0.36 + pointer.ry * 0.9;
      const tiltX = 0.28 + pointer.rx * 0.6;

      drawAtmosphere(cx, cy, radius * 1.08, 0.95);
      drawAstrolabeFrame(cx, cy, radius * 1.02, t * 0.85);
      drawOrbitRings(cx, cy, radius * 1.05, t * 0.8, "back");

      // Light source vector (top-left front)
      const lx = -0.45;
      const ly = -0.52;
      const lz = 0.72;

      const sorted = asciiSamples
        .map((pt) => {
          const r = rotate3D(pt, tiltX, spinY, -0.1);
          const s = project(r, cx, cy, radius * 1.06);
          return { r, s, pt };
        })
        .sort((a, b) => a.s.z - b.s.z);

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const { r, s, pt } of sorted) {
        const dot = Math.max(0, r.x * lx + r.y * ly + r.z * lz);
        const rim = Math.pow(1 - Math.max(0, r.z), 1.8) * 0.48;
        const land = pt.continent > -0.05 ? 1 : 0.42;
        const luma = Math.min(1, (dot * 0.85 + rim * 0.55 + 0.14) * land);
        const idx = Math.max(1, Math.min(ASCII_CHARS.length - 1, Math.floor(luma * (ASCII_CHARS.length - 1))));
        const glyph = ASCII_CHARS[idx];
        const fontSize = Math.round(7.5 + s.depth * 6.5);
        ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;

        const alpha = (0.14 + s.depth * 0.78) * (0.45 + luma * 0.55);
        ctx.fillStyle =
          luma > 0.72 && s.depth > 0.55
            ? `rgba(245, 236, 228, ${alpha.toFixed(3)})`
            : luma > 0.42
              ? `rgba(232, 212, 160, ${alpha.toFixed(3)})`
              : `rgba(168, 107, 61, ${alpha.toFixed(3)})`;
        ctx.fillText(glyph, s.x, s.y);
      }

      drawOrbitRings(cx, cy, radius * 1.05, t * 0.8, "front");
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.315;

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
      pointer.rx += (pointer.trx - pointer.rx) * Math.min(1, dt * 6);
      pointer.ry += (pointer.try - pointer.ry) * Math.min(1, dt * 6);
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
      pointer.trx = Math.max(-0.5, Math.min(0.5, ny * 0.48));
      pointer.try = Math.max(-0.6, Math.min(0.6, nx * 0.6));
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
    if (reducedMotion) {
      render();
    } else {
      start();
    }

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

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      role="presentation"
    />
  );
}
