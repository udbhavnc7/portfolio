import { Flag, Medal, Sparkles, Target, Trophy } from "lucide-react";
import { achievements } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const iconFor = (name: string) => {
  const cls = "h-5 w-5";
  switch (name) {
    case "trophy":
      return <Trophy className={cls} />;
    case "medal":
      return <Medal className={cls} />;
    case "flag":
      return <Flag className={cls} />;
    case "target":
      return <Target className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
};

export default function Achievements() {
  return (
    <section id="achievements" className="relative px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Achievements" title="Milestones so far" className="mb-12" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item, i) => {
            const win = Boolean(item.winner);
            return (
              <Reveal key={item.title} delay={(i % 3) * 70}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-500 ease-out hover:-translate-y-1 ${
                    win ? "milestone-win-card" : ""
                  }`}
                  style={{
                    borderColor: win
                      ? "rgba(var(--t-light-rgb),0.48)"
                      : "rgba(var(--t-accent-rgb),0.16)",
                    background: win
                      ? "linear-gradient(150deg, rgba(var(--t-surface-a),0.72), rgba(var(--t-deep-rgb),0.22) 48%, rgba(var(--t-surface-b),0.92))"
                      : "linear-gradient(150deg, rgba(var(--t-surface-a),0.5), rgba(var(--t-surface-b),0.85))",
                    boxShadow: win
                      ? "0 0 32px rgba(var(--t-accent-rgb),0.14), 0 18px 46px rgba(0,0,0,0.45), inset 0 1px 0 rgba(var(--t-light-rgb),0.22)"
                      : undefined,
                    animationDelay: win ? `${i * -1.8}s` : undefined,
                  }}
                >
                  {/* Diagonal sheen sweep on winning cards */}
                  {win && (
                    <div
                      aria-hidden="true"
                      className="milestone-win-sheen pointer-events-none absolute inset-0 z-0"
                      style={{ animationDelay: `${i * 1.9}s` }}
                    />
                  )}

                  <div
                    className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background: win
                        ? "radial-gradient(circle at 50% 0%, rgba(var(--t-light-rgb),0.22), transparent 62%)"
                        : "radial-gradient(circle at 50% 0%, rgba(var(--t-accent-rgb),0.14), transparent 60%)",
                    }}
                  />

                  <div className="relative z-10 mb-5 flex items-center justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                        win
                          ? "border-[rgba(var(--t-light-rgb),0.55)] bg-[rgba(var(--t-accent-rgb),0.16)] text-[var(--t-accent-light)] shadow-[0_0_20px_rgba(var(--t-accent-rgb),0.28)]"
                          : "border-[rgba(var(--t-accent-rgb),0.3)] text-[var(--t-accent)]"
                      }`}
                    >
                      {iconFor(item.icon)}
                    </div>
                    {win && (
                      <span
                        className="rounded-full px-3 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[var(--t-on-accent)]"
                        style={{
                          background:
                            "linear-gradient(135deg, var(--t-accent-light) 0%, var(--t-accent) 100%)",
                          boxShadow: "0 4px 16px rgba(var(--t-accent-rgb),0.32)",
                        }}
                      >
                        {item.rank}
                      </span>
                    )}
                  </div>

                  <h3 className="font-playfair gold-text relative z-10 text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="relative z-10 mt-1 font-sans text-xs text-[var(--t-muted)]">
                    {item.issuer}
                  </p>
                  <p className="relative z-10 mt-3 font-sans text-[12px] leading-relaxed text-[var(--t-muted-2)]">
                    {item.description}
                  </p>

                  <div className="relative z-10 mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] ${
                          win
                            ? "border-[rgba(var(--t-light-rgb),0.38)] bg-[rgba(var(--t-accent-rgb),0.1)] text-[var(--t-accent-light)]"
                            : "border-[rgba(var(--t-accent-rgb),0.22)] text-[var(--t-accent)]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="relative z-10 mt-auto flex items-center justify-between pt-5">
                    <span
                      className={`font-playfair text-[11px] uppercase tracking-[0.14em] ${
                        win
                          ? "font-semibold text-[var(--t-accent-light)]"
                          : "text-[var(--t-cream-bright)]"
                      }`}
                    >
                      {win ? "Podium Winner" : item.rank}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--t-muted-dim)]">
                      {item.year}
                    </span>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
