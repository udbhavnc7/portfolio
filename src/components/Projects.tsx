import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github, Play } from "lucide-react";
import { homeProjectSlugs, projects, type Project } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ProjectCover({ project, index }: { project: Project; index: number }) {
  const angle = 128 + (index % 4) * 14;
  return (
    <div
      className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-500 md:min-h-[380px] md:p-8"
      style={{
        background: `linear-gradient(${angle}deg, rgba(var(--t-surface-a),0.95) 0%, rgba(var(--t-deep-rgb),0.42) 55%, rgba(var(--t-card-bot),0.98) 100%)`,
        borderColor: "rgba(var(--t-accent-rgb),0.15)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 70% 20%, rgba(var(--t-accent-rgb),0.18), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border"
        style={{ borderColor: "rgba(var(--t-light-rgb),0.14)" }}
      />
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full border"
        style={{ borderColor: "rgba(var(--t-light-rgb),0.1)" }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[rgba(var(--t-light-rgb),0.7)]">
          {project.number}
        </span>
        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name} live site`}
              title="Live demo"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-light-rgb),0.36)] bg-[rgba(var(--t-accent-rgb),0.12)] text-[var(--t-accent-light)] transition-all duration-300 hover:border-[var(--t-accent-light)] hover:bg-[rgba(var(--t-accent-rgb),0.22)]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.name} on GitHub`}
              title="GitHub repository"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-cream-rgb),0.28)] text-[var(--t-cream-bright)] transition-all duration-300 hover:border-[var(--t-accent-light)] hover:text-[var(--t-accent-light)]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="relative z-10 mt-10">
        <div
          className="pointer-events-none absolute -inset-6 rounded-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(var(--t-light-rgb),0.16) 0%, transparent 78%)",
            filter: "blur(20px)",
          }}
        />
        <div className="relative flex flex-col items-center justify-center rounded-xl border border-[rgba(var(--t-light-rgb),0.14)] px-6 py-10 text-center">
          <p className="font-playfair gold-text text-3xl tracking-tight md:text-4xl">
            {project.name}
          </p>
          <span className="mt-3 h-px w-12 bg-[rgba(var(--t-light-rgb),0.5)]" />
          <p className="mt-3 max-w-[240px] font-playfair text-xs italic leading-relaxed text-[rgba(var(--t-cream-rgb),0.8)]">
            {project.tagline}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 flex items-center justify-between">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1 w-6 rounded-full"
              style={{ background: `rgba(var(--t-light-rgb),${0.5 - i * 0.14})` }}
            />
          ))}
        </div>
        <span className="rounded-full border border-[rgba(var(--t-light-rgb),0.28)] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[rgba(var(--t-light-rgb),0.8)]">
          {project.platform}
        </span>
      </div>
    </div>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div className="flex flex-col">
      <div className="mb-3 flex items-center gap-3">
        <span className="h-[2px] w-6" style={{ background: "var(--t-accent-light)", opacity: 0.7 }} />
        <span className="font-playfair text-[11px] uppercase tracking-[0.25em] text-[var(--t-accent-light)]">
          {project.category}
        </span>
      </div>

      <h3 className="font-playfair gold-text text-3xl font-semibold md:text-4xl">
        {project.name}
      </h3>

      <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[var(--t-muted)]">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-col gap-3">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span className="mt-1 flex-shrink-0 text-[var(--t-accent-light)]">
              <Play className="h-3 w-3 fill-current" />
            </span>
            <span className="font-sans text-[13px] leading-relaxed text-[var(--t-muted-2)]">
              {bullet}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[rgba(var(--t-accent-rgb),0.28)] bg-[rgba(var(--t-accent-rgb),0.06)] px-3 py-1 font-mono text-[10px] tracking-wide text-[var(--t-accent)]"
          >
            {tag}
          </span>
        ))}
      </div>

      {(project.href || project.liveUrl) && (
        <div className="mt-6 flex flex-wrap items-center gap-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full px-4 py-2 font-playfair text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--t-on-accent)] transition-all duration-300 hover:brightness-110"
              style={{
                background:
                  "linear-gradient(135deg, var(--t-accent-light) 0%, var(--t-accent) 100%)",
                boxShadow: "0 6px 20px rgba(var(--t-accent-rgb),0.24)",
              }}
            >
              Live Demo
              <ExternalLink className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-fit items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-accent)]"
            >
              View repository
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <Reveal delay={40}>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
        <div className={flipped ? "md:order-2" : ""}>
          <ProjectCover project={project} index={index} />
        </div>
        <div className={flipped ? "md:order-1" : ""}>
          <ProjectDetails project={project} />
        </div>
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const featured = homeProjectSlugs
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  return (
    <section id="projects" className="relative overflow-visible px-6 py-16 md:px-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected Work" title="Projects I've built" />
          <Link
            to="/Projects"
            className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-accent)]"
          >
            All projects ({projects.length})
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="flex flex-col gap-20 md:gap-32">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsGrid({ items }: { items: Project[] }) {
  return (
    <div className="flex flex-col gap-20 md:gap-28">
      {items.map((project, index) => (
        <ProjectCard key={project.slug} project={project} index={index} />
      ))}
    </div>
  );
}

export function ProjectFilters({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`rounded-full border px-4 py-2 font-playfair text-[11px] uppercase tracking-[0.16em] transition-all duration-300 ${
            value === option
              ? "border-[var(--t-accent)] bg-[rgba(var(--t-accent-rgb),0.14)] text-[var(--t-accent)]"
              : "border-[rgba(var(--t-accent-rgb),0.2)] text-[var(--t-muted)] hover:border-[rgba(var(--t-accent-rgb),0.5)] hover:text-[var(--t-accent)]"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function useProjectFilters() {
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);
  return { categories, active, setActive, filtered };
}
