import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function BackLink() {
  return (
    <Link
      to="/#home"
      className="group inline-flex items-center gap-2 font-sans text-[11px] uppercase tracking-[0.18em] text-[var(--t-muted)] transition-colors hover:text-[var(--t-accent)]"
    >
      <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
      Back to home
    </Link>
  );
}
