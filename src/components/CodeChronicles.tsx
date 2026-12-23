import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { fallbackRepos, profile, type Repo } from "../data/content";
import ContributionGraph from "./ContributionGraph";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  HTML: "#e34c26",
  CSS: "#563d7c",
};

export function useRepos(limit = 6) {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos.slice(0, limit));

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=${limit}`
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("github"))))
      .then((data: Array<Record<string, string>>) => {
        if (cancelled || !Array.isArray(data) || data.length === 0) return;
        setRepos(
          data
            .filter((r) => !r.fork)
            .slice(0, limit)
            .map((r) => ({
              name: r.name,
              description: r.description || "No description provided.",
              language: r.language || "",
              url: r.html_url,
              updated: (r.updated_at || "").slice(0, 10),
            }))
        );
      })
      .catch(() => {
        /* keep the snapshot */
      });
    return () => {
      cancelled = true;
    };
  }, [limit]);

  return repos;
}

export function RepoCard({ repo }: { repo: Repo }) {
  const dot = LANG_COLORS[repo.language] || "var(--t-accent)";
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[rgba(var(--t-accent-rgb),0.14)] bg-[rgba(var(--t-surface-b),0.72)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(var(--t-accent-rgb),0.4)]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, rgba(var(--t-accent-rgb),0.14), transparent 60%)",
        }}
      />
      <div className="relative z-10 flex items-start justify-between gap-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--t-muted-dim)]">
          Repository
        </p>
        <ArrowUpRight className="h-4 w-4 text-[var(--t-accent-deep)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--t-accent)]" />
      </div>

      <div className="relative z-10 mt-6">
        <p className="font-playfair text-base font-semibold text-[var(--t-cream-bright)] group-hover:text-[var(--t-accent)]">
          {repo.name}
        </p>
        <p className="mt-2 line-clamp-3 font-sans text-[11.5px] leading-relaxed text-[var(--t-muted)]">
          {repo.description}
        </p>
      </div>

      <div className="relative z-10 mt-4 flex items-center gap-2">
        {repo.language && (
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--t-muted-2)]">
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: dot }}
            />
            {repo.language}
          </span>
        )}
      </div>
    </a>
  );
}

type Props = { showHeading?: boolean; limit?: number };

export default function CodeChronicles({ showHeading = true, limit = 3 }: Props) {
  const repos = useRepos(Math.max(6, limit));
  const shown = repos.slice(0, limit);

  return (
    <section id="repos" className="relative px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            eyebrow="Learning in Public"
            title={
              <>
                Code <em className="font-playfair italic">Chronicles</em>
              </>
            }
            className="mb-4"
          />
        )}

        <Reveal delay={60}>
          <p className="max-w-2xl font-sans text-sm leading-relaxed text-[var(--t-muted)]">
            A running log of what I&apos;m building and studying — AI systems, full-stack
            applications, mobile development and the data structures underneath. Every repo
            here is a step, not a finished product.
          </p>
        </Reveal>

        <Reveal delay={100} className="mt-10">
          <div className="rounded-2xl border border-[rgba(var(--t-accent-rgb),0.12)] bg-[rgba(var(--t-surface-b),0.54)] p-5 md:p-6">
            <ContributionGraph />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((repo, i) => (
            <Reveal key={repo.name} delay={i * 50}>
              <RepoCard repo={repo} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-8 flex justify-end">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-accent)]"
            >
              View More
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
