import { skillGroups } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const maxItems = Math.max(...skillGroups.map((g) => g.items.length));

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Skills" title="What I work with" className="mb-10" />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, i) => {
            const pct = Math.round((group.items.length / maxItems) * 100);
            return (
              <Reveal key={group.title} delay={i * 60}>
                <div
                  className="group relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1"
                  style={{
                    borderColor: "rgba(var(--t-accent-rgb),0.16)",
                    background:
                      "linear-gradient(145deg, rgba(var(--t-surface-a),0.55), rgba(var(--t-surface-b),0.85))",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(circle at 85% 0%, rgba(var(--t-accent-rgb),0.14), transparent 55%)",
                    }}
                  />

                  <div className="relative z-10 mb-3 flex items-center justify-between">
                    <h3 className="font-playfair text-base font-semibold text-[var(--t-cream-bright)] md:text-lg">
                      {group.title}
                    </h3>
                    <span className="font-mono text-[11px] text-[var(--t-accent-deep)]">
                      {group.items.length} skills
                    </span>
                  </div>

                  <div className="relative z-10 mb-5 h-2 w-full overflow-hidden rounded-full bg-[rgba(var(--t-accent-rgb),0.1)]">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${pct}%`,
                        background: "linear-gradient(90deg,var(--t-accent-deep),var(--t-accent),var(--t-accent-light))",
                        boxShadow: "0 0 14px rgba(var(--t-accent-rgb),0.4)",
                      }}
                    />
                  </div>

                  <div className="relative z-10 flex flex-wrap gap-x-3 gap-y-3">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="flex items-center gap-1.5 font-sans text-[11px] text-[var(--t-muted-2)] md:text-xs"
                      >
                        <span className="h-1 w-1 rounded-full bg-[var(--t-accent)]" />
                        {item}
                      </span>
                    ))}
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
