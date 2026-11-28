import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { moreLinks, navLinks, profile } from "../data/content";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState("home");
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape closes whichever overlay is open; a click away closes the dropdown
  useEffect(() => {
    if (!menuOpen && !moreOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMoreOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-more]")) setMoreOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen, moreOpen]);

  // highlight the section currently in view (home page only)
  useEffect(() => {
    if (location.pathname !== "/") return;
    const ids = ["home", "about", "projects", "skills", "journey", "achievements", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const isActive = (to: string) => {
    const hash = to.split("#")[1];
    return location.pathname === "/" && active === hash;
  };

  // Same URL means the router does not navigate and the page does not move,
  // so a section link clicked twice would feel dead. Scroll it ourselves.
  const jumpTo = (to: string, close?: () => void) => (e: React.MouseEvent) => {
    close?.();
    const hash = to.split("#")[1];
    if (!hash || location.pathname !== "/" || location.hash !== `#${hash}`) return;
    const el = document.getElementById(hash);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ${
          scrolled ? "rounded-full px-3 py-2 backdrop-blur-xl sm:px-4" : ""
        }`}
        style={
          scrolled
            ? {
                background: "rgba(18,16,14,0.72)",
                border: "1px solid rgba(212,175,122,0.14)",
              }
            : undefined
        }
      >
        <Link to="/#home" className="group flex items-center gap-3" aria-label="Udbhav N Chandragiri — home">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(212,175,122,0.35)] transition-colors duration-300 group-hover:border-[#d4af7a]">
            <span className="font-playfair text-lg tracking-tight text-[#d4af7a]">
              {profile.monogram}
            </span>
            <span className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{ boxShadow: "0 0 22px rgba(212,175,122,0.35)" }}
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-playfair text-[13px] tracking-[0.22em] text-[#e9e3d5] uppercase">
              Udbhav N C
            </span>
            <span className="mt-1 font-sans text-[8px] tracking-[0.32em] text-[#a86b3d] uppercase">
              {profile.title}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <nav
            className="relative hidden items-center gap-1 rounded-full border px-1.5 py-1.5 backdrop-blur-md transition-all duration-300 md:flex"
            style={{
              background: "rgba(15,13,11,0.35)",
              borderColor: "rgba(212,175,122,0.16)",
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={jumpTo(link.to)}
                className={`font-playfair rounded-full px-4 py-2 text-[13px] uppercase tracking-[0.12em] transition-all duration-300 ${
                  isActive(link.to)
                    ? "text-[#d4af7a]"
                    : "text-[#f5ece4]/60 hover:text-[#d4af7a]"
                }`}
                style={
                  isActive(link.to)
                    ? { background: "rgba(212,175,122,0.1)" }
                    : undefined
                }
              >
                {link.label}
              </Link>
            ))}

            <div className="relative" data-more="">
              <button
                type="button"
                onClick={() => setMoreOpen((v) => !v)}
                aria-expanded={moreOpen}
                aria-haspopup="true"
                className="font-playfair flex items-center gap-1 rounded-full px-4 py-2 text-[13px] uppercase tracking-[0.12em] text-[#f5ece4]/60 transition-all duration-300 hover:text-[#d4af7a]"
              >
                More
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {moreOpen && (
                <div
                  className="absolute right-0 top-[calc(100%+14px)] w-56 overflow-hidden rounded-2xl border p-2 backdrop-blur-xl"
                  style={{
                    background: "rgba(15,13,11,0.92)",
                    borderColor: "rgba(212,175,122,0.2)",
                    boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
                  }}
                >
                  {moreLinks.map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={jumpTo(item.to, () => setMoreOpen(false))}
                      className="font-playfair block rounded-xl px-4 py-2.5 text-[12px] uppercase tracking-[0.14em] text-[#c4bcae] transition-colors duration-200 hover:bg-[rgba(212,175,122,0.1)] hover:text-[#d4af7a]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <Link
            to="/#contact"
            onClick={jumpTo("/#contact")}
            className="font-playfair rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#0f0d0b] transition-all duration-300 hover:brightness-110 sm:px-5 sm:py-2.5 sm:text-sm"
            style={{
              background: "linear-gradient(135deg, #e8d4a0 0%, #d4af7a 100%)",
              boxShadow: "0 6px 24px rgba(212,175,122,0.25)",
            }}
          >
            Hire Me
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border text-[#d4af7a] backdrop-blur-md transition-all duration-300 md:hidden"
            style={{
              background: "rgba(15,13,11,0.5)",
              borderColor: "rgba(212,175,122,0.3)",
            }}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-[60] transition-all duration-500 md:hidden ${
          menuOpen ? "pointer-events-auto visible opacity-100" : "pointer-events-none invisible opacity-0"
        }`}
        style={{ background: "rgba(18,16,14,0.97)" }}
      >
        <div className="flex items-center justify-between px-6 pt-6">
          <span className="font-playfair text-sm uppercase tracking-[0.28em] text-[#d4af7a]">
            Menu
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(212,175,122,0.3)] text-[#d4af7a]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="mt-10 flex flex-col gap-1 px-6">
          {[...navLinks, ...moreLinks].map((link, i) => (
            <Link
              key={`${link.label}-${i}`}
              to={link.to}
              onClick={jumpTo(link.to, () => setMenuOpen(false))}
              className="font-playfair border-b border-[rgba(212,175,122,0.12)] py-4 text-2xl text-[#f5ece4] transition-colors hover:text-[#d4af7a]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="px-6 pt-10">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] uppercase tracking-widest text-[#a86b3d]"
          >
            github.com/{profile.githubUser}
          </a>
        </div>
      </div>
    </header>
  );
}
