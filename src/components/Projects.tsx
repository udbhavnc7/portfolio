import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Play } from "lucide-react";
import { projects, type Project } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

function ProjectCover({ project, index }: { project: Project; index: number }) {
  return (
    <div
      className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border p-6 transition-all duration-500 md:min-h-[380px] md:p-8"
      style={{
        background: project.gradient,
        borderColor: "rgba(212,175,122,0.15)",
        boxShadow: "0 8px 30px rgba(0,0,0,0.45)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 70% 20%, rgba(212,175,122,0.18), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border"
        style={{ borderColor: "rgba(232,212,160,0.14)" }}
      />
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-full border"
        style={{ borderColor: "rgba(232,212,160,0.1)" }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#e8d4a0]/70">
          0{index + 1}
        </span>
        {project.href && (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} on GitHub`}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(233,227,213,0.28)] text-[#e9e3d5] transition-all duration-300 hover:border-[#e8d4a0] hover:text-[#e8d4a0]"
          >
            <Github className="h-4 w-4" />
          </a>
        )}
      </div>

      <div className="relative z-10 mt-10">
        <div
          className="pointer-events-none absolute -inset-6 rounded-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(232,212,160,0.16) 0%, transparent 78%)",
            filter: "blur(20px)",
          }}
        />
        <div className="relative flex flex-col items-center justify-center rounded-xl border border-[rgba(232,212,160,0.14)] px-6 py-10 text-center">
          <p className="font-playfair gold-text text-3xl tracking-tight md:text-4xl">
            {project.name}
          </p>
          <span className="mt-3 h-px w-12 bg-[#e8d4a0]/50" />
          <p className="mt-3 max-w-[240px] font-playfair text-xs italic leading-relaxed text-[#e9e3d5]/80">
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
              style={{ background: `rgba(232,212,160,${0.5 - i * 0.14})` }}
            />
          ))}
        </div>
        <span className="rounded-full border border-[rgba(232,212,160,0.28)] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#e8d4a0]/80">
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
        <span className="h-[2px] w-6" style={{ background: "#e8d4a0", opacity: 0.7 }} />
        <span className="font-playfair text-[11px] uppercase tracking-[0.25em] text-[#e8d4a0]">
          {project.category}
        </span>
      </div>

      <h3 className="font-playfair gold-text text-3xl font-semibold md:text-4xl">
        {project.name}
      </h3>

      <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-[#a89f8f]">
        {project.description}
      </p>

      <ul className="mt-5 flex flex-col gap-3">
        {project.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-3">
            <span className="mt-1 flex-shrink-0 text-[#e8d4a0]">
              <Play className="h-3 w-3 fill-current" />
            </span>
            <span className="font-sans text-[13px] leading-relaxed text-[#c4bcae]">
              {bullet}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[rgba(212,175,122,0.28)] bg-[rgba(212,175,122,0.06)] px-3 py-1 font-mono text-[10px] tracking-wide text-[#d4af7a]"
          >
            {tag}
          </span>
        ))}
      </div>

      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex w-fit items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#d4af7a]"
        >
          View repository
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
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
  return (
    <section id="projects" className="relative overflow-visible px-6 py-16 md:px-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Selected Work" title="Projects I've built" />
          <Link
            to="/Projects"
            className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#d4af7a]"
          >
            All projects
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="flex flex-col gap-20 md:gap-32">
          {projects.map((project, index) => (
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
              ? "border-[#d4af7a] bg-[rgba(212,175,122,0.14)] text-[#d4af7a]"
              : "border-[rgba(212,175,122,0.2)] text-[#a89f8f] hover:border-[rgba(212,175,122,0.5)] hover:text-[#d4af7a]"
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
