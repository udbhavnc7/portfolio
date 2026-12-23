import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ChevronDown,
  Code2,
  Compass,
  Github,
  Layers,
  Linkedin,
  Menu,
  Trophy,
  X,
} from "lucide-react";
import { moreLinks, navLinks, profile } from "../data/content";

const MORE_META: Record<string, { Icon: typeof Layers; note: string }> = {
  Skills: { Icon: Layers, note: "Core stack & tooling" },
  Journey: { Icon: Compass, note: "Education & milestones" },
  Certifications: { Icon: Award, note: "Credentials & courses" },
  Achievements: { Icon: Trophy, note: "Hackathons & awards" },
  "Code Chronicles": { Icon: Code2, note: "Live GitHub repos" },
  Journal: { Icon: BookOpen, note: "Notes & writing" },
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [pill, setPill] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const location = useLocation();

  // Scroll state + hairline reading progress
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 28);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [location.pathname]);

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

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    };
  }, []);

  // Escape & click-outside dismiss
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

  // Section observer on home page
  useEffect(() => {
    if (location.pathname !== "/") return;
    const ids = [
      "home",
      "about",
      "projects",
      "skills",
      "journey",
      "certifications",
      "achievements",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-42% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const isMoreRouteActive = () => {
    const path = location.pathname.toLowerCase();
    if (path === "/codechronicles" || path === "/blogs") return true;
    return (
      location.pathname === "/" &&
      ["skills", "journey", "certifications", "achievements"].includes(active)
    );
  };

  const isLinkActive = (to: string) => {
    const [route, hash] = to.split("#");
    const locPath = location.pathname.toLowerCase();
    if (location.pathname === "/" && hash) return active === hash;
    if (to === "/#about") return locPath === "/about";
    if (to === "/#projects") return locPath === "/projects";
    return route !== "/" && locPath === route.toLowerCase();
  };

  const isMoreItemActive = (to: string) => {
    const [route, hash] = to.split("#");
    if (location.pathname === "/" && hash) return active === hash;
    return route !== "/" && location.pathname.toLowerCase() === route.toLowerCase();
  };

  // Measure active pill target via rects so nested wrappers never skew offsetLeft
  useLayoutEffect(() => {
    const measure = () => {
      const nav = navRef.current;
      if (!nav) return;
      const activePrimary = navLinks.find((l) => isLinkActive(l.to));
      const target = activePrimary
        ? itemRefs.current[activePrimary.label]
        : isMoreRouteActive() || moreOpen
          ? moreBtnRef.current
          : null;

      if (!target) {
        setPill((prev) => ({ ...prev, visible: false }));
        return;
      }
      const navRect = nav.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      setPill({
        left: targetRect.left - navRect.left - nav.clientLeft,
        width: targetRect.width,
        visible: true,
      });
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, location.pathname, moreOpen]);

  const jumpTo = (to: string, close?: () => void) => (e: React.MouseEvent) => {
    close?.();
    const hash = to.split("#")[1];
    if (!hash || location.pathname !== "/" || location.hash !== `#${hash}`) return;
    const el = document.getElementById(hash);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openMoreHover = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setMoreOpen(true);
  };

  const closeMoreHover = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMoreOpen(false), 140);
  };

  return (
    <header className="fixed left-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`relative mx-auto flex max-w-7xl items-center justify-between transition-all duration-500 ${
          scrolled
            ? "rounded-full px-3 py-2 backdrop-blur-2xl sm:px-4"
            : "rounded-full px-1 py-1 sm:px-2"
        }`}
        style={
          scrolled
            ? {
                background: "rgba(var(--t-soft-rgb), 0.78)",
                border: "1px solid rgba(var(--t-accent-rgb), 0.2)",
                boxShadow:
                  "0 14px 44px rgba(0,0,0,0.45), inset 0 1px 0 rgba(var(--t-light-rgb), 0.1)",
              }
            : {
                border: "1px solid transparent",
              }
        }
      >
        {/* Left: Brand emblem */}
        <Link
          to="/#home"
          onClick={jumpTo("/#home")}
          className="group flex flex-shrink-0 items-center gap-3"
          aria-label="Udbhav N Chandragiri — home"
        >
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.4)] bg-[rgba(var(--t-soft-rgb),0.55)] backdrop-blur-md transition-all duration-300 group-hover:border-[var(--t-accent)] sm:h-11 sm:w-11">
            <span
              className="pointer-events-none absolute inset-[3px] rounded-full border border-dashed border-[rgba(var(--t-accent-rgb),0.22)] transition-transform duration-700 group-hover:rotate-45"
            />
            <span className="font-playfair relative text-base tracking-tight text-[var(--t-accent-light)] sm:text-lg">
              {profile.monogram}
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-playfair text-[13px] tracking-[0.22em] text-[var(--t-cream-bright)] uppercase">
              Udbhav N C
            </span>
            <span className="mt-1 hidden font-mono text-[8.5px] tracking-[0.26em] text-[var(--t-accent-deep)] uppercase sm:block">
              {profile.title}
            </span>
          </span>
        </Link>

        {/* Center: Floating frosted capsule with sliding active indicator */}
        <nav
          ref={navRef}
          aria-label="Primary"
          className="relative hidden items-center gap-0.5 rounded-full border p-1 backdrop-blur-xl md:flex"
          style={{
            background: scrolled
              ? "rgba(var(--t-bg-rgb), 0.42)"
              : "rgba(var(--t-soft-rgb), 0.56)",
            borderColor: "rgba(var(--t-accent-rgb), 0.18)",
            boxShadow: scrolled ? "none" : "0 10px 30px rgba(0,0,0,0.32)",
          }}
        >
          {/* Gliding active background pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 left-0 top-1 rounded-full transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              width: pill.width,
              transform: `translateX(${pill.left}px)`,
              opacity: pill.visible ? 1 : 0,
              background: "rgba(var(--t-accent-rgb), 0.15)",
              border: "1px solid rgba(var(--t-accent-rgb), 0.28)",
              boxShadow: "inset 0 1px 0 rgba(var(--t-light-rgb), 0.18)",
            }}
          />

          {navLinks.map((link) => {
            const isActive = isLinkActive(link.to);
            return (
              <Link
                key={link.label}
                ref={(el) => {
                  itemRefs.current[link.label] = el;
                }}
                to={link.to}
                onClick={jumpTo(link.to)}
                className={`font-playfair relative z-10 rounded-full px-4 py-1.5 text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--t-accent-light)]"
                    : "text-[rgba(var(--t-cream-rgb),0.66)] hover:text-[var(--t-cream-bright)]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div
            className="relative"
            data-more=""
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") openMoreHover();
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") closeMoreHover();
            }}
          >
            <button
              ref={moreBtnRef}
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className={`font-playfair relative z-10 flex items-center gap-1 rounded-full px-4 py-1.5 text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                moreOpen || isMoreRouteActive()
                  ? "text-[var(--t-accent-light)]"
                  : "text-[rgba(var(--t-cream-rgb),0.66)] hover:text-[var(--t-cream-bright)]"
              }`}
            >
              Explore
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Upgraded 2-column glass dropdown */}
            <div
              role="menu"
              className={`absolute right-0 top-[calc(100%+14px)] w-[360px] origin-top-right overflow-hidden rounded-2xl border p-2 backdrop-blur-2xl transition-all duration-200 ${
                moreOpen
                  ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-1.5 scale-[0.97] opacity-0"
              }`}
              style={{
                background: "rgba(var(--t-soft-rgb), 0.94)",
                borderColor: "rgba(var(--t-accent-rgb), 0.22)",
                boxShadow:
                  "0 26px 70px rgba(0,0,0,0.62), inset 0 1px 0 rgba(var(--t-light-rgb), 0.1)",
              }}
            >
              <div className="grid grid-cols-2 gap-1">
                {moreLinks.map((item) => {
                  const meta = MORE_META[item.label] ?? { Icon: Layers, note: "" };
                  const Icon = meta.Icon;
                  const itemActive = isMoreItemActive(item.to);
                  return (
                    <Link
                      key={item.label}
                      role="menuitem"
                      to={item.to}
                      onClick={jumpTo(item.to, () => setMoreOpen(false))}
                      className="group flex items-start gap-2.5 rounded-xl border px-3 py-2.5 transition-all duration-200"
                      style={{
                        borderColor: itemActive
                          ? "rgba(var(--t-accent-rgb), 0.3)"
                          : "transparent",
                        background: itemActive
                          ? "rgba(var(--t-accent-rgb), 0.12)"
                          : "transparent",
                      }}
                    >
                      <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--t-accent-rgb),0.2)] bg-[rgba(var(--t-accent-rgb),0.06)] text-[var(--t-accent)] transition-colors group-hover:border-[rgba(var(--t-accent-rgb),0.45)] group-hover:text-[var(--t-accent-light)]">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <span className="min-w-0">
                        <span className="font-playfair block text-[11.5px] uppercase tracking-[0.12em] text-[var(--t-cream-bright)] group-hover:text-[var(--t-accent-light)]">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block truncate font-sans text-[10px] text-[var(--t-muted)]">
                          {meta.note}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </nav>

        {/* Right: Quick social + primary CTA */}
        <div className="flex flex-shrink-0 items-center gap-2 sm:gap-2.5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.2)] bg-[rgba(var(--t-soft-rgb),0.45)] text-[var(--t-cream-bright)] backdrop-blur-md transition-all duration-200 hover:border-[var(--t-accent)] hover:text-[var(--t-accent-light)] lg:flex"
          >
            <Github className="h-3.5 w-3.5" />
          </a>

          <Link
            to="/#contact"
            onClick={jumpTo("/#contact")}
            className="font-playfair group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--t-on-accent)] transition-all duration-300 hover:brightness-110 sm:px-5 sm:py-2.5 sm:text-xs"
            style={{
              background:
                "linear-gradient(135deg, var(--t-accent-light) 0%, var(--t-accent) 100%)",
              boxShadow: "0 6px 22px rgba(var(--t-accent-rgb),0.26)",
            }}
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border text-[var(--t-accent)] backdrop-blur-md transition-all duration-300 md:hidden"
            style={{
              background: "rgba(var(--t-soft-rgb),0.6)",
              borderColor: "rgba(var(--t-accent-rgb),0.3)",
            }}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>

        {/* Subtle hairline reading progress bar along bottom edge when scrolled */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-0 left-6 right-6 h-[1.5px] overflow-hidden rounded-full transition-opacity duration-500 ${
            scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: "rgba(var(--t-accent-rgb), 0.1)" }}
        >
          <div
            className="h-full origin-left rounded-full"
            style={{
              transform: `scaleX(${progress})`,
              background:
                "linear-gradient(90deg, var(--t-accent-deep), var(--t-accent), var(--t-accent-light))",
            }}
          />
        </div>
      </div>

      {/* Mobile full-screen drawer */}
      <div
        className={`fixed inset-0 z-[60] flex flex-col transition-all duration-400 md:hidden ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
        style={{
          background: "rgba(var(--t-bg-rgb), 0.96)",
          backdropFilter: "blur(24px)",
        }}
      >
        <div className="flex items-center justify-between border-b border-[rgba(var(--t-accent-rgb),0.14)] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.4)] font-playfair text-sm text-[var(--t-accent-light)]">
              {profile.monogram}
            </span>
            <span className="font-playfair text-xs uppercase tracking-[0.24em] text-[var(--t-accent)]">
              Navigation
            </span>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.3)] text-[var(--t-accent)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-6 py-6">
          {[...navLinks, ...moreLinks].map((link, i) => {
            const activeItem = isLinkActive(link.to) || isMoreItemActive(link.to);
            return (
              <Link
                key={`${link.label}-${i}`}
                to={link.to}
                onClick={jumpTo(link.to, () => setMenuOpen(false))}
                className="group flex items-center justify-between border-b border-[rgba(var(--t-accent-rgb),0.1)] py-3.5 transition-colors"
              >
                <span className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-[var(--t-accent-deep)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-playfair text-xl transition-colors ${
                      activeItem
                        ? "text-[var(--t-accent-light)]"
                        : "text-[var(--t-cream)] group-hover:text-[var(--t-accent)]"
                    }`}
                  >
                    {link.label}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--t-accent-deep)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--t-accent)]" />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-between border-t border-[rgba(var(--t-accent-rgb),0.14)] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.26)] text-[var(--t-cream)]"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.26)] text-[var(--t-cream)]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
          <Link
            to="/#contact"
            onClick={jumpTo("/#contact", () => setMenuOpen(false))}
            className="font-playfair rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--t-on-accent)]"
            style={{
              background:
                "linear-gradient(135deg, var(--t-accent-light), var(--t-accent))",
            }}
          >
            Hire Me
          </Link>
        </div>
      </div>
    </header>
  );
}
