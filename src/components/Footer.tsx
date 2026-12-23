import { Link } from "react-router-dom";
import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(212,175,122,0.12)] px-6 py-7 sm:pb-16 md:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="font-playfair text-xs tracking-[0.16em] text-[#a89f8f]">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-mono text-[10px] tracking-wide text-[#6d6558]">
          Built with React, TypeScript &amp; Tailwind CSS
        </p>
        <Link
          to="/#home"
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a86b3d] transition-colors hover:text-[#d4af7a]"
        >
          Back to top ↑
        </Link>
      </div>
    </footer>
  );
}
