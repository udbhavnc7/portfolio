import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { journal } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export const JournalGrid = () => (
  <div className="grid gap-4 md:grid-cols-3">
    {journal.map((post, i) => (
      <Reveal key={post.title} delay={i * 60}>
        <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[rgba(var(--t-accent-rgb),0.14)] bg-[rgba(var(--t-surface-b),0.72)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[rgba(var(--t-accent-rgb),0.4)]">
          <span className="w-fit rounded-full border border-[rgba(var(--t-accent-rgb),0.25)] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--t-accent-deep)]">
            {post.category}
          </span>
          <h3 className="font-playfair mt-4 text-base font-semibold leading-snug text-[var(--t-cream-bright)] transition-colors group-hover:text-[var(--t-accent)]">
            {post.title}
          </h3>
          <p className="mt-2 font-sans text-[11.5px] leading-relaxed text-[var(--t-muted)]">
            {post.excerpt}
          </p>
          <p className="mt-auto pt-5 font-mono text-[10px] text-[var(--t-muted-dim)]">
            Coming soon · {post.read}
          </p>
        </article>
      </Reveal>
    ))}
  </div>
);

export default function Writing() {
  return (
    <section id="blogs" className="relative px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-6">
          <div>
            <SectionHeading
              eyebrow="Writing"
              title={
                <>
                  From the <em className="font-playfair italic">Journal</em>
                </>
              }
            />
            <Reveal delay={70}>
              <p className="mt-3 max-w-md font-sans text-sm text-[var(--t-muted)]">
                Notes on what I&apos;m learning, one post at a time.
              </p>
            </Reveal>
          </div>
          <Reveal delay={90}>
            <Link
              to="/blogs"
              className="group hidden items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-accent)] sm:inline-flex"
            >
              View More
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10">
          <JournalGrid />
        </div>
      </div>
    </section>
  );
}
