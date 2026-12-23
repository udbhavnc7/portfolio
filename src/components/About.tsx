import { Link } from "react-router-dom";
import { ArrowRight, Globe2, Mail, Sparkles } from "lucide-react";
import { about, marqueeRows, profile } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const iconMap: Record<string, string> = {
  HTML: "html5/html5-original.svg",
  CSS: "css3/css3-original.svg",
  React: "react/react-original.svg",
  TypeScript: "typescript/typescript-original.svg",
  JavaScript: "javascript/javascript-original.svg",
  Flutter: "flutter/flutter-original.svg",
  "Jetpack Compose": "kotlin/kotlin-original.svg",
  "Node.js": "nodejs/nodejs-original.svg",
  FastAPI: "fastapi/fastapi-original.svg",
  PostgreSQL: "postgresql/postgresql-original.svg",
  Firebase: "firebase/firebase-plain.svg",
  Supabase: "supabase/supabase-original.svg",
  RAG: "python/python-original.svg",
  Gemini: "google/google-original.svg",
  Python: "python/python-original.svg",
  C: "c/c-original.svg",
  Kotlin: "kotlin/kotlin-original.svg",
  SQL: "mysql/mysql-original.svg",
  Git: "git/git-original.svg",
  GitHub: "github/github-original.svg",
};

function TechChip({ label }: { label: string }) {
  const icon = iconMap[label];
  return (
    <span className="flex flex-shrink-0 items-center gap-2 rounded-xl border border-[rgba(var(--t-accent-rgb),0.16)] bg-[rgba(var(--t-surface-b),0.7)] px-3.5 py-2 transition-colors duration-300 hover:border-[rgba(var(--t-accent-rgb),0.45)]">
      {icon ? (
        <img
          src={DEVICON + icon}
          alt=""
          width={16}
          height={16}
          loading="lazy"
          className="h-4 w-4 object-contain"
        />
      ) : (
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--t-accent)]" />
      )}
      <span className="font-sans text-xs font-medium text-[var(--t-cream-bright)]">{label}</span>
    </span>
  );
}

function MarqueeRow({ items, reverse }: { items: string[]; reverse?: boolean }) {
  const doubled = [...items, ...items, ...items, ...items];
  return (
    <div className="marquee-mask mask-fade-x overflow-hidden">
      <div className={`marquee-track gap-3 py-1.5 ${reverse ? "reverse" : ""}`}>
        {doubled.map((item, i) => (
          <TechChip key={`${item}-${i}`} label={item} />
        ))}
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-4 py-16 md:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <SectionHeading eyebrow={about.eyebrow} title={about.heading} />
            <Reveal delay={80}>
              <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-[var(--t-muted)] md:text-base">
                {about.intro}
              </p>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <Link
              to="/About"
              className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-accent)]"
            >
              About Me
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* about visual + copy */}
        <div className="mt-12 grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <Reveal>
            <div className="relative">
              <div
                className="relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-2xl border"
                style={{
                  borderColor: "rgba(var(--t-accent-rgb),0.18)",
                  background:
                    "radial-gradient(circle at 50% 30%, rgba(var(--t-accent-rgb),0.14), transparent 60%), linear-gradient(160deg,rgba(var(--t-surface-a),0.9),rgba(var(--t-surface-b),0.95) 70%)",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-6 rounded-full border border-dashed"
                  style={{ borderColor: "rgba(var(--t-accent-rgb),0.2)" }}
                />
                <div className="relative text-center">
                  <span className="font-playfair text-6xl tracking-tight text-[rgba(var(--t-accent-rgb),0.2)]">
                    UNC
                  </span>
                  <p className="font-rochester mt-3 text-2xl text-[var(--t-accent)]">
                    Udbhav N Chandragiri
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--t-accent-deep)]">
                    Mangaluru · India
                  </p>
                </div>
              </div>

              {about.badges.slice(0, 2).map((badge, i) => (
                <div
                  key={badge.label}
                  className={`absolute rounded-xl border px-3.5 py-2 backdrop-blur-md ${
                    i === 0 ? "-right-3 bottom-10" : "-left-3 top-10"
                  }`}
                  style={{
                    borderColor: "rgba(var(--t-accent-rgb),0.35)",
                    background: "rgba(var(--t-soft-rgb),0.85)",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
                  }}
                >
                  <p className="flex items-center gap-1.5 font-sans text-[10px] font-medium text-[var(--t-accent)]">
                    <Sparkles className="h-3 w-3" /> {badge.label}
                  </p>
                  <p className="mt-1 max-w-[145px] font-sans text-[10px] leading-snug text-[var(--t-muted-2)]">
                    {badge.note}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="flex h-full flex-col justify-center gap-5">
              {about.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="font-sans text-sm leading-relaxed text-[var(--t-muted-2)] md:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
              <div className="mt-2 grid grid-cols-2 gap-3">
                {[
                  { label: "Projects shipped", value: "4+" },
                  { label: "Hackathon podiums", value: "3" },
                  { label: "National win", value: "1" },
                  { label: "Certifications", value: "2" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="card-surface px-4 py-3 transition-colors duration-300"
                  >
                    <p className="font-playfair text-2xl text-[var(--t-cream-bright)]">{stat.value}</p>
                    <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.14em] text-[var(--t-muted)]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* tech marquee */}
        <Reveal className="mt-16">
          <p className="mb-4 font-playfair text-[11px] uppercase tracking-[0.28em] text-[var(--t-accent-deep)]">
            Crafting experiences powered by next-gen tech
          </p>
          <div className="flex flex-col gap-2">
            {marqueeRows.map((row, i) => (
              <MarqueeRow key={i} items={row} reverse={i % 2 === 1} />
            ))}
          </div>
        </Reveal>

        {/* CTA band */}
        <Reveal className="mt-16">
          <div
            className="relative overflow-hidden rounded-3xl border px-6 py-12 text-center md:px-16"
            style={{
              borderColor: "rgba(var(--t-accent-rgb),0.18)",
              background:
                "radial-gradient(ellipse at 20% 120%, rgba(var(--t-deep-rgb),0.22), transparent 60%), radial-gradient(ellipse at 85% -20%, rgba(var(--t-accent-rgb),0.16), transparent 55%), var(--t-bg)",
            }}
          >
            <p className="font-playfair mx-auto max-w-2xl text-2xl leading-snug text-[var(--t-cream-bright)] md:text-3xl">
              {about.strip.line1}
              <br />
              <span className="gold-text">{about.strip.line2}</span>
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#contact"
                className="rounded-lg px-4 py-2 font-sans text-[11px] font-semibold text-[var(--t-on-accent)] transition-transform hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg,var(--t-accent-light),var(--t-accent))" }}
              >
                Get started
              </a>
              <a
                href="#projects"
                className="rounded-lg border border-[rgba(var(--t-accent-rgb),0.4)] px-4 py-2 font-sans text-[11px] font-semibold text-[var(--t-accent)] transition-colors hover:bg-[rgba(var(--t-accent-rgb),0.08)]"
              >
                Read More
              </a>
            </div>
          </div>
        </Reveal>

        {/* timezone + contact pill */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="card-surface flex h-full flex-col justify-between gap-6 p-6 md:p-8">
              <div>
                <p className="flex items-center gap-2 font-playfair text-xs uppercase tracking-[0.24em] text-[var(--t-accent-deep)]">
                  <Globe2 className="h-3.5 w-3.5" /> Availability
                </p>
                <p className="font-playfair mt-3 max-w-xs text-lg leading-snug text-[var(--t-title-from)] md:text-xl">
                  {about.timezone.title}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {about.timezone.zones.map((zone) => (
                  <span
                    key={zone}
                    className="rounded-lg border border-[rgba(var(--t-cream-rgb),0.15)] bg-[rgba(0,0,0,0.4)] px-2.5 py-1 font-mono text-[11px] text-[var(--t-muted-2)]"
                  >
                    {zone}
                  </span>
                ))}
                <span className="rounded-lg border border-[var(--t-accent)] bg-[rgba(var(--t-accent-rgb),0.2)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--t-accent)]">
                  India
                </span>
                <span className="ml-auto font-sans text-[11px] font-medium tracking-wide text-[var(--t-muted-2)]">
                  Remote-friendly
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="card-surface flex h-full flex-col justify-between gap-6 p-6 md:p-8">
              <div>
                <p className="font-playfair text-xs uppercase tracking-[0.24em] text-[var(--t-accent-deep)]">
                  {about.contactCard.eyebrow}
                </p>
                <p className="font-playfair mt-3 max-w-sm text-lg italic leading-snug text-[var(--t-title-from)] md:text-xl">
                  {about.contactCard.title}
                </p>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[rgba(var(--t-accent-rgb),0.35)] bg-[rgba(var(--t-accent-rgb),0.06)] px-5 py-2.5 font-mono text-[11px] uppercase tracking-wide text-[var(--t-accent)] transition-colors hover:bg-[rgba(var(--t-accent-rgb),0.14)]"
              >
                <Mail className="h-3.5 w-3.5" />
                {profile.email}
              </a>
            </div>
          </Reveal>
        </div>

        {/* services */}
        <Reveal className="mt-16">
          <div className="marquee-mask mask-fade-x overflow-hidden">
            <div className="marquee-track gap-4">
              {[...about.services, ...about.services, ...about.services].map(
                (service, i) => (
                  <div
                    key={`${service.title}-${i}`}
                    className="card-surface w-[240px] flex-shrink-0 p-5 transition-all duration-300 hover:-translate-y-1"
                  >
                    <p className="font-playfair text-xs font-semibold text-[var(--t-cream-bright)]">
                      {service.title}
                    </p>
                    <p className="mt-2 font-sans text-[10px] leading-relaxed text-[var(--t-muted)]">
                      {service.text}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
