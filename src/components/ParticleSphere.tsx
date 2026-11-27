import { useMemo } from "react";

type Props = { className?: string };

const COUNT = 1050;
const RADIUS = 153;

/** Fibonacci-sphere point cloud projected once into a static dotted globe. */
function buildPoints() {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const tiltX = 0.42;
  const spin = 0.6;
  const pts: { x: number; y: number; r: number; o: number }[] = [];

  for (let i = 0; i < COUNT; i++) {
    const y = 1 - (i / (COUNT - 1)) * 2;
    const ring = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;

    let px = Math.cos(theta) * ring;
    let pz = Math.sin(theta) * ring;

    // spin around Y
    const sx = px * Math.cos(spin) - pz * Math.sin(spin);
    pz = px * Math.sin(spin) + pz * Math.cos(spin);
    px = sx;

    // tilt around X
    const py = y * Math.cos(tiltX) - pz * Math.sin(tiltX);
    const depth = y * Math.sin(tiltX) + pz * Math.cos(tiltX);

    const perspective = 1 / (1.85 - depth * 0.5);
    const x = 160 + px * RADIUS * perspective;
    const yy = 160 + py * RADIUS * perspective;
    const t = (depth + 1) / 2; // 0 = back, 1 = front

    pts.push({
      x,
      y: yy,
      r: 0.42 + t * 0.95,
      o: 0.12 + t * 0.7,
    });
  }
  return pts.sort((a, b) => a.o - b.o);
}

export default function ParticleSphere({ className = "" }: Props) {
  const points = useMemo(buildPoints, []);

  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <radialGradient id="sphere-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d4af7a" stopOpacity="0.16" />
          <stop offset="70%" stopColor="#d4af7a" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#d4af7a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="160" cy="160" r="150" fill="url(#sphere-glow)" />
      <g fill="#d4af7a">
        {points.map((p, i) => (
          <circle
            key={i}
            cx={p.x.toFixed(2)}
            cy={p.y.toFixed(2)}
            r={p.r.toFixed(2)}
            opacity={p.o.toFixed(3)}
          />
        ))}
      </g>
    </svg>
  );
}
