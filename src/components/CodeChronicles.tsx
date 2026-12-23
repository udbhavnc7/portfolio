import { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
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

/** Keeps curated 2, 6, 7 entries (DARWIN, Sanchay, SJEC-ATLAS), enriched from GitHub API when online. */
export function useRepos(limit = 3) {
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos.slice(0, limit));

  useEffect(() => {
    let cancelled = false;
    fetch(
      `https://api.github.com/users/${profile.githubUser}/repos?sort=updated&per_page=100`
    )
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("github"))))
      .then((data: Array<Record<string, string>>) => {
        if (cancelled || !Array.isArray(data) || data.length === 0) return;
        const byName = new Map(
          data
            .filter((r) => !r.fork && r.name)
            .map((r) => [r.name.toLowerCase(), r])
        );
        const merged = fallbackRepos.map((item) => {
          const live = byName.get(item.name.toLowerCase());
          if (!live) return item;
          return {
            ...item,
            description: live.description || item.description,
            language: live.language || item.language,
            updated: (live.updated_at || item.updated).slice(0, 10),
          };
        });
        setRepos(merged.slice(0, limit));
      })
      .catch(() => {
        /* keep the curated snapshot */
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
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[rgba(var(--t-accent-rgb),0.14)] bg-[rgba(var(--t-surface-b),0.72)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(var(--t-accent-rgb),0.4)]">
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle at 90% 0%, rgba(var(--t-accent-rgb),0.14), transparent 60%)",
        }}
      />
      <div className="relative z-10 flex items-center justify-between gap-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--t-muted-dim)]">
          {repo.number ? `${repo.number} · Repository` : "Repository"}
        </p>
        <div className="flex items-center gap-2">
          {repo.liveUrl && (
            <a
              href={repo.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${repo.name} live deployment`}
              title="Live demo"
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.3)] text-[var(--t-accent-light)] transition-colors hover:border-[var(--t-accent-light)] hover:bg-[rgba(var(--t-accent-rgb),0.14)]"
            >
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          <a
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${repo.name} on GitHub`}
            title="GitHub repository"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.2)] text-[var(--t-accent-deep)] transition-colors hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
          >
            <Github className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="relative z-10 mt-6">
        <a
          href={repo.liveUrl || repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-playfair inline-block text-base font-semibold text-[var(--t-cream-bright)] transition-colors group-hover:text-[var(--t-accent)]"
        >
          {repo.name}
        </a>
        <p className="mt-2 line-clamp-3 font-sans text-[11.5px] leading-relaxed text-[var(--t-muted)]">
          {repo.description}
        </p>
      </div>

      <div className="relative z-10 mt-5 flex items-center justify-between gap-2">
        {repo.language ? (
          <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--t-muted-2)]">
            <span className="h-2 w-2 rounded-full" style={{ background: dot }} />
            {repo.language}
          </span>
        ) : (
          <span />
        )}
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--t-accent)] transition-opacity hover:opacity-80"
        >
          Code
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}

type Props = { showHeading?: boolean; limit?: number };

export default function CodeChronicles({ showHeading = true, limit = 3 }: Props) {
  const repos = useRepos(limit);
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
            A running log of what I&apos;m building and studying — backend experimentation,
            mobile finance and campus wayfinding. Every repo here is a step, not a finished
            product.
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
