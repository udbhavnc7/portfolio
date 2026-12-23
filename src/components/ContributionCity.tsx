import { useMemo } from "react";
import { contributionText, type ContributionDay } from "../lib/contributions";

type Props = {
  weeks: (ContributionDay | null)[][];
  onHover: (hover: { clientX: number; clientY: number; text: string } | null) => void;
};

const TW = 7; // half tile width
const TH = 4; // half tile height (2:1 isometric)
const MAX_H = 104;
const MIN_H = 10;

/** Face colours per contribution level; level 0 is bare ground, not a tower. */
const FACES = [
  {
    top: "rgba(var(--t-cream-rgb),0.07)",
    left: "rgba(var(--t-cream-rgb),0.04)",
    right: "rgba(var(--t-cream-rgb),0.03)",
    stroke: "transparent",
  },
  {
    top: "rgba(var(--t-light-rgb),0.40)",
    left: "rgba(var(--t-accent-rgb),0.28)",
    right: "rgba(var(--t-deep-rgb),0.40)",
    stroke: "rgba(0,0,0,0.28)",
  },
  {
    top: "rgba(var(--t-light-rgb),0.58)",
    left: "rgba(var(--t-accent-rgb),0.42)",
    right: "rgba(var(--t-deep-rgb),0.52)",
    stroke: "rgba(0,0,0,0.28)",
  },
  {
    top: "rgba(var(--t-light-rgb),0.76)",
    left: "rgba(var(--t-accent-rgb),0.56)",
    right: "rgba(var(--t-deep-rgb),0.66)",
    stroke: "rgba(0,0,0,0.28)",
  },
  {
    top: "rgba(var(--t-light-rgb),0.95)",
    left: "rgba(var(--t-accent-rgb),0.72)",
    right: "rgba(var(--t-deep-rgb),0.82)",
    stroke: "rgba(0,0,0,0.28)",
  },
];

/**
 * Isometric "GitHub city": every day is a tower whose height is its commit
 * count, drawn back-to-front with three shaded faces (roof / left / right).
 */
export default function ContributionCity({ weeks, onHover }: Props) {
  const { buildings, width, height } = useMemo(() => {
    const peak = Math.max(1, ...weeks.flat().map((d) => d?.count ?? 0));
    const x0 = 6 * TW + 12;
    const width = x0 + Math.max(weeks.length, 1) * TW + 12;

    const list: {
      key: string;
      day: ContributionDay;
      cx: number;
      cy: number;
      h: number;
      depth: number;
    }[] = [];

    weeks.forEach((week, wi) => {
      for (let di = 0; di < 7; di++) {
        const day = week[di];
        if (!day) continue;
        list.push({
          key: day.date,
          day,
          cx: x0 + (wi - di) * TW,
          cy: (wi + di) * TH,
          h:
            day.count === 0
              ? 0
              : Math.round(MIN_H + (day.count / peak) * (MAX_H - MIN_H)),
          depth: wi + di,
        });
      }
    });

    // trim the canvas to the geometry actually drawn, then shift it into view
    const pad = 14;
    const minY = list.length ? Math.min(...list.map((b) => b.cy - b.h - TH)) : 0;
    const maxY = list.length ? Math.max(...list.map((b) => b.cy + TH)) : TH * 2;
    const shift = pad - minY;
    list.forEach((b) => {
      b.cy += shift;
    });

    // painter's algorithm: draw the far rows first
    list.sort((a, b) => a.depth - b.depth);

    return { buildings: list, width, height: Math.round(maxY - minY + pad * 2) };
  }, [weeks]);

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mx-auto block h-auto w-full max-w-[760px]"
        role="img"
        aria-label="Isometric map of GitHub contributions: one tower per day, taller towers for more commits"
        onMouseLeave={() => onHover(null)}
      >
        <defs>
          <radialGradient id="city-ground" cx="50%" cy="50%" r="50%">
            <stop offset="0%" style={{ stopColor: "var(--t-accent)", stopOpacity: 0.12 }} />
            <stop offset="100%" style={{ stopColor: "var(--t-accent)", stopOpacity: 0 }} />
          </radialGradient>
        </defs>

        <ellipse
          cx={width / 2}
          cy={height - 34}
          rx={width * 0.4}
          ry={30}
          fill="url(#city-ground)"
        />

        {buildings.map(({ key, day, cx, cy, h, depth }) => {
          const face = FACES[Math.min(Math.max(day.level, 0), 4)];
          const text = contributionText(day);
          const show = (e: { clientX: number; clientY: number }) =>
            onHover({ clientX: e.clientX, clientY: e.clientY, text });

          return (
            <g
              key={key}
              data-city-tower=""
              className={h ? "city-building" : undefined}
              style={h ? { animationDelay: `${depth * 4}ms` } : undefined}
              stroke={face.stroke}
              strokeWidth="0.4"
              onMouseEnter={show}
              onMouseMove={show}
              // touch screens have no hover, so a tap pins the tooltip instead
              onPointerDown={(e) => {
                if (e.pointerType !== "mouse") show(e);
              }}
            >
              {h > 0 && (
                <>
                  {/* left face */}
                  <polygon
                    points={`${cx - TW},${cy - h} ${cx},${cy - h + TH} ${cx},${cy + TH} ${cx - TW},${cy}`}
                    fill={face.left}
                  />
                  {/* right face */}
                  <polygon
                    points={`${cx},${cy - h + TH} ${cx + TW},${cy - h} ${cx + TW},${cy} ${cx},${cy + TH}`}
                    fill={face.right}
                  />
                </>
              )}
              {/* roof — and the whole tile on days without commits */}
              <polygon
                points={`${cx},${cy - h - TH} ${cx + TW},${cy - h} ${cx},${cy - h + TH} ${cx - TW},${cy - h}`}
                fill={face.top}
              />
            </g>
          );
        })}
      </svg>

      <p className="mt-1 text-center font-mono text-[10px] text-[var(--t-muted-foot)]">
        One tower per day · height = commits · tap or hover a tower for its date
      </p>
    </div>
  );
}
