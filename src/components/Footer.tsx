import { Link } from "react-router-dom";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(var(--t-accent-rgb),0.12)] px-6 pb-16 pt-7 md:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-playfair text-xs tracking-[0.16em] text-[var(--t-muted)]">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-[10px] tracking-wide text-[var(--t-muted-foot)]">
          Built with React, TypeScript &amp; Tailwind CSS
        </p>
        <Link
          to="/#home"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--t-accent-deep)] transition-colors hover:text-[var(--t-accent)]"
        >
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
