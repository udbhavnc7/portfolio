import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Github, Sparkles } from "lucide-react";
import { profile } from "../data/content";
import {
  MONTHS,
  contributionText,
  type ContributionDay as Day,
} from "../lib/contributions";
import ContributionCity from "./ContributionCity";

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;

const LEVEL_COLORS = [
  "rgba(var(--t-cream-rgb),0.12)",
  "rgba(var(--t-accent-rgb),0.24)",
  "rgba(var(--t-accent-rgb),0.46)",
  "rgba(var(--t-accent-rgb),0.72)",
  "var(--t-accent-light)",
];

const MIRROR = `https://github-contributions-api.jogruber.de/v4/${profile.githubUser}?y=last`;

/**
 * GitHub's own calendar through the companion function first (a minute of cache
 * at most), then the public mirror if the function is unreachable — a local dev
 * server without the function, say.
 *
 * GitHub Pages serves static files only, so its build sets VITE_STATIC_HOSTING
 * and asks the mirror directly instead of spending a request on a 404.
 */
const SOURCES =
  import.meta.env.VITE_STATIC_HOSTING === "true"
    ? [MIRROR]
    : [`/api/contributions?user=${profile.githubUser}`, MIRROR];

/** Refresh a long-lived tab so new commits show up without a reload. */
const REFRESH_MS = 5 * 60 * 1000;

export default function ContributionGraph() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [iso, setIso] = useState(false);
  const [hover, setHover] = useState<{ x: number; y: number; text: string } | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  const request = useRef(0);

  const load = useCallback(async () => {
    const id = ++request.current;

    for (const url of SOURCES) {
      try {
        const response = await fetch(url, { cache: "no-store" });
        if (!response.ok) continue;
        const data: { contributions?: Day[] } = await response.json();
        if (id !== request.current) return;
        if (data.contributions?.length) {
          loaded.current = true;
          setDays(data.contributions);
          setFailed(false);
          return;
        }
      } catch {
        // try the next source
      }
    }

    if (id === request.current && !loaded.current) setFailed(true);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    const refresh = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", refresh);
    const timer = window.setInterval(refresh, REFRESH_MS);
    return () => {
      document.removeEventListener("visibilitychange", refresh);
      window.clearInterval(timer);
    };
  }, [load]);

  const { weeks, monthLabels, total } = useMemo(() => {
    if (!days || days.length === 0)
      return {
        weeks: [] as (Day | null)[][],
        monthLabels: [] as { label: string; left: number }[],
        total: 0,
      };

    // pad the leading week so day 0 sits on Sunday
    const firstDay = new Date(days[0].date + "T00:00:00").getDay();
    const padded: (Day | null)[] = [...Array(firstDay).fill(null), ...days];

    const weekRows: (Day | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      weekRows.push(padded.slice(i, i + 7));
    }

    const labels: { label: string; left: number }[] = [];
    let lastMonth = -1;
    weekRows.forEach((week, i) => {
      const first = week.find(Boolean);
      if (!first) return;
      const month = new Date(first.date + "T00:00:00").getMonth();
      if (month !== lastMonth && i < weekRows.length - 1) {
        labels.push({ label: MONTHS[month], left: i * STEP });
        lastMonth = month;
      }
    });

    return {
      weeks: weekRows,
      monthLabels: labels,
      total: days.reduce((sum, d) => sum + d.count, 0),
    };
  }, [days]);

  const width = weeks.length * STEP;

  // keep the tooltip inside the card, however far the chart scrolls
  const placeHover = (x: number, y: number, text: string) => {
    const cardWidth = wrapRef.current?.getBoundingClientRect().width ?? 0;
    const limit = Math.max(cardWidth - 60, 60);
    setHover({ x: Math.min(Math.max(x, 60), limit), y, text });
  };

  const hoverFromCursor = (h: { clientX: number; clientY: number; text: string } | null) => {
    if (!h) return setHover(null);
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    placeHover(h.clientX - rect.left, h.clientY - rect.top - 10, h.text);
  };

  // a tap pins a tower's tooltip on touch screens; tapping elsewhere dismisses it
  useEffect(() => {
    if (!hover) return;
    const dismiss = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-city-tower], [data-contrib-cell]"))
        setHover(null);
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [hover]);

  const hoverFromCell = (el: Element, day: Day) => {
    const rect = el.getBoundingClientRect();
    const parent = wrapRef.current?.getBoundingClientRect();
    if (!parent) return;
    placeHover(
      rect.left - parent.left + CELL / 2,
      rect.top - parent.top - 8,
      contributionText(day),
    );
  };

  return (
    <div className="relative w-full select-none" ref={wrapRef}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <p className="font-sans text-[13px] text-[var(--t-muted)]">
          My activity on <span className="font-semibold text-[var(--t-cream-bright)]">GitHub</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setHover(null);
            setIso((v) => !v);
          }}
          className="group flex flex-shrink-0 items-center gap-1.5 rounded-full border border-[rgba(var(--t-accent-rgb),0.25)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--t-muted)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
          aria-pressed={iso}
        >
          <Sparkles className="h-3 w-3" />
          {iso ? "Flat view" : "3D city"}
        </button>
      </div>

      {failed && (
        <div className="rounded-xl border border-[rgba(var(--t-accent-rgb),0.16)] p-4">
          <p className="font-sans text-xs text-[var(--t-muted)]">
            Live contribution data couldn&apos;t be loaded right now.
          </p>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--t-accent)] hover:underline"
          >
            <Github className="h-3.5 w-3.5" /> See activity on GitHub
          </a>
        </div>
      )}

      {!failed && !days && (
        <div className="flex items-end gap-[3px] overflow-hidden" aria-hidden="true">
          {Array.from({ length: 40 }).map((_, i) => (
            <div
              key={i}
              className="animate-pulse rounded-[2px]"
              style={{
                width: CELL,
                height: 7 * STEP,
                background: "rgba(var(--t-cream-rgb),0.05)",
              }}
            />
          ))}
        </div>
      )}

      {days && (
        <>
          {iso ? (
            <ContributionCity weeks={weeks} onHover={hoverFromCursor} />
          ) : (
            <div className="overflow-x-auto pb-1">
              <div className="min-w-max">
                <div className="relative mb-[10px] h-[15px]" style={{ width }}>
                  {monthLabels.map((label, i) => (
                    <span
                      key={`${label.label}-${i}`}
                      className="absolute top-0 whitespace-nowrap font-mono text-[10px] leading-none text-[var(--t-muted-dim)]"
                      style={{ left: label.left }}
                    >
                      {label.label}
                    </span>
                  ))}
                </div>

                <div className="flex w-max gap-[3px]">
                  {weeks.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-[3px]">
                      {Array.from({ length: 7 }).map((_, di) => {
                        const day = week[di];
                        if (!day) {
                          return <div key={di} style={{ width: CELL, height: CELL }} />;
                        }
                        return (
                          <div
                            key={day.date}
                            data-contrib-cell=""
                            className="contrib-cell rounded-[2px] transition-colors duration-200 hover:ring-1 hover:ring-[var(--t-accent-light)]"
                            style={{
                              width: CELL,
                              height: CELL,
                              background: LEVEL_COLORS[Math.min(day.level, 4)],
                            }}
                            onMouseEnter={(e) => hoverFromCell(e.currentTarget, day)}
                            onMouseLeave={() => setHover(null)}
                            onPointerDown={(e) => {
                              if (e.pointerType !== "mouse") hoverFromCell(e.currentTarget, day);
                            }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] text-[var(--t-muted-dim)]">
              <span className="text-[var(--t-cream-bright)]">{total.toLocaleString()}</span> contributions
              in the last year
            </p>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[10px] text-[var(--t-muted-dim)]">Less</span>
              {LEVEL_COLORS.map((color, i) => (
                <span
                  key={i}
                  className="rounded-[2px]"
                  style={{ width: CELL, height: CELL, background: color }}
                />
              ))}
              <span className="font-mono text-[10px] text-[var(--t-muted-dim)]">More</span>
            </div>
          </div>

          {hover && (
            <div
              className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-[rgba(var(--t-accent-rgb),0.3)] px-2 py-1 font-mono text-[10px] text-[var(--t-cream-bright)]"
              style={{ left: hover.x, top: hover.y, background: "var(--t-bg-soft)" }}
            >
              {hover.text}
            </div>
          )}
        </>
      )}
    </div>
  );
}
