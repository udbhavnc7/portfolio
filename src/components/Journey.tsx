import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { education, experience } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Journey() {
  return (
    <section id="journey" className="relative px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Journey" title="Education & experience" className="mb-12" />

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          {/* education timeline */}
          <div>
            <p className="mb-6 flex items-center gap-2 font-playfair text-xs uppercase tracking-[0.24em] text-[var(--t-accent-deep)]">
              <GraduationCap className="h-4 w-4" /> Education
            </p>

            <div className="relative pl-6">
              <span
                className="absolute bottom-2 left-[5px] top-2 w-px"
                style={{ background: "rgba(var(--t-accent-rgb),0.22)" }}
              />
              <div className="flex flex-col gap-8">
                {education.map((item, i) => (
                  <Reveal key={item.title} delay={i * 70}>
                    <div className="relative">
                      <span
                        className="absolute -left-6 top-1.5 h-[11px] w-[11px] rounded-full border"
                        style={{
                          borderColor: "var(--t-accent)",
                          background: i === 0 ? "var(--t-accent)" : "var(--t-bg)",
                          boxShadow: i === 0 ? "0 0 12px rgba(var(--t-accent-rgb),0.6)" : "none",
                        }}
                      />
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--t-accent-deep)]">
                        {item.period}
                      </p>
                      <h3 className="font-playfair mt-2 text-base font-semibold text-[var(--t-cream-bright)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-sans text-xs text-[var(--t-muted)]">{item.org}</p>
                      <p className="mt-1 inline-block rounded-full border border-[rgba(var(--t-accent-rgb),0.24)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--t-accent)]">
                        {item.meta}
                      </p>
                      {item.points.length > 0 && (
                        <ul className="mt-3 flex flex-col gap-1.5">
                          {item.points.map((point) => (
                            <li
                              key={point}
                              className="font-sans text-[12px] leading-relaxed text-[var(--t-muted)]"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* experience */}
          <div>
            <p className="mb-6 flex items-center gap-2 font-playfair text-xs uppercase tracking-[0.24em] text-[var(--t-accent-deep)]">
              <Briefcase className="h-4 w-4" /> Experience
            </p>

            <Reveal>
              <div
                className="relative overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1 md:p-7"
                style={{
                  borderColor: "rgba(var(--t-accent-rgb),0.16)",
                  background:
                    "linear-gradient(150deg, rgba(var(--t-surface-a),0.6), rgba(var(--t-surface-b),0.85))",
                }}
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(var(--t-accent-rgb),0.16), transparent 70%)",
                  }}
                />
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--t-accent-deep)]">
                  {experience.period}
                </p>
                <h3 className="font-playfair mt-2 text-lg font-semibold text-[var(--t-cream-bright)]">
                  {experience.role}
                </h3>
                <p className="mt-1 flex flex-wrap items-center gap-2 font-sans text-xs text-[var(--t-muted)]">
                  {experience.company}
                  <span className="text-[var(--t-thumb-hover)]">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[var(--t-accent)]" />
                    {experience.location}
                  </span>
                </p>

                <ul className="mt-4 flex flex-col gap-2.5">
                  {experience.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-[var(--t-accent)]" />
                      <span className="font-sans text-[12px] leading-relaxed text-[var(--t-muted-2)]">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[rgba(var(--t-accent-rgb),0.24)] px-2.5 py-1 font-mono text-[10px] text-[var(--t-accent)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
