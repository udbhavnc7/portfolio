import { useEffect, useRef, useState } from "react";
import { ArrowRight, Download, Github, Globe, Linkedin, Mail, MapPin, Orbit, Terminal } from "lucide-react";
import { profile } from "../data/content";
import ParticleSphere, { type RotatorMode } from "./ParticleSphere";

const ROTATOR_MODES: { id: RotatorMode; label: string; Icon: typeof Globe }[] = [
  { id: "globe", label: "Globe", Icon: Globe },
  { id: "orb", label: "Orb", Icon: Orbit },
  { id: "ascii", label: "ASCII", Icon: Terminal },
];

function useTypewriter(words: string[], speed = 90, pause = 1500) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let timeout: number;

    if (!deleting && text === word) {
      timeout = window.setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    } else {
      timeout = window.setTimeout(
        () => {
          setText((prev) =>
            deleting ? word.slice(0, prev.length - 1) : word.slice(0, prev.length + 1)
          );
        },
        deleting ? speed / 2 : speed
      );
    }
    return () => window.clearTimeout(timeout);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const [rotatorMode, setRotatorMode] = useState<RotatorMode>("globe");
  const cardRef = useRef<HTMLDivElement>(null);

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 10;
    const ry = (px - 0.5) * 12;
    card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    card.style.setProperty("--rx", `${rx.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${ry.toFixed(2)}deg`);
    card.style.setProperty("--sheen", "1");
  };

  const handleCardLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    card.style.setProperty("--sheen", "0");
  };

  return (
    <section
      id="home"
      className="hero-grain relative flex min-h-svh items-center overflow-hidden px-6 pb-20 pt-28 md:px-16 md:pt-32"
    >
      {/* ambient glows */}
      <div
        className="pointer-events-none absolute -right-32 top-0 h-[740px] w-[740px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--t-accent-rgb),0.12) 0%, rgba(var(--t-accent-rgb),0.035) 45%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[440px] w-[440px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--t-deep-rgb),0.11) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 md:grid-cols-2">
        <div>
          <span className="eyebrow">{profile.eyebrow}</span>

          <h1 className="font-playfair mt-4 text-5xl leading-[1.05] tracking-tight text-[var(--t-cream-bright)] md:text-7xl">
            {profile.heroHeadline}{" "}
            <span className="gold-text">{profile.name}</span>
          </h1>

          <div className="mt-5 flex h-8 items-center">
            <span className="font-playfair caret text-xl italic text-[var(--t-accent-warm)] md:text-2xl">
              {typed}
            </span>
          </div>

          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[var(--t-muted)] md:text-base">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="font-playfair group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[var(--t-on-accent)] transition-all duration-300 hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, var(--t-accent-light) 0%, var(--t-accent) 100%)",
                boxShadow: "0 10px 34px rgba(var(--t-accent-rgb),0.28)",
              }}
            >
              View Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.resume.replace(/^\//, "")}`}
              download
              className="font-playfair inline-flex items-center gap-2 rounded-full border border-[rgba(var(--t-accent-rgb),0.4)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[var(--t-accent)] backdrop-blur-sm transition-all duration-300 hover:border-[var(--t-accent)] hover:bg-[rgba(var(--t-accent-rgb),0.08)]"
            >
              <Download className="h-4 w-4" />
              View Resume
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            {[
              { href: profile.github, label: "GitHub", Icon: Github },
              { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
              { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.22)] bg-[rgba(var(--t-soft-rgb),0.45)] text-[var(--t-cream-bright)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--t-accent)] hover:bg-[rgba(var(--t-accent-rgb),0.12)] hover:text-[var(--t-accent)]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="ml-1 font-mono text-[11px] tracking-wide text-[var(--t-muted)] transition-colors hover:text-[var(--t-accent)]"
            >
              {profile.phone}
            </a>
          </div>
        </div>

        {/* portrait / signature card with live 3D celestial rotator */}
        <div className="relative flex h-[470px] items-center justify-center sm:h-[540px] md:h-[620px]">
          <ParticleSphere
            mode={rotatorMode}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 sm:h-[510px] sm:w-[510px] md:h-[660px] md:w-[660px]"
          />

          <div
            className="animate-float relative z-10"
            style={{ perspective: "1000px" }}
          >
            <div
              ref={cardRef}
              onPointerMove={handleCardMove}
              onPointerLeave={handleCardLeave}
              className="hero-card-beam relative flex h-[340px] w-[262px] flex-col items-center justify-center overflow-hidden rounded-2xl border backdrop-blur-md transition-transform duration-200 ease-out md:h-[388px] md:w-[300px]"
              style={{
                borderColor: "rgba(var(--t-accent-rgb),0.36)",
                background:
                  "linear-gradient(160deg, rgba(var(--t-card-top),0.68) 0%, rgba(var(--t-card-mid),0.78) 48%, rgba(var(--t-soft-rgb),0.88) 100%)",
                boxShadow:
                  "0 30px 90px rgba(0,0,0,0.7), inset 0 1px 0 rgba(var(--t-light-rgb),0.22)",
                transform: "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                transformStyle: "preserve-3d",
              }}
            >
              {/* corner brackets */}
              <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-[rgba(var(--t-accent-rgb),0.9)]" />
              <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-[rgba(var(--t-accent-rgb),0.9)]" />
              <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[rgba(var(--t-accent-rgb),0.9)]" />
              <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[rgba(var(--t-accent-rgb),0.9)]" />

              {/* subtle ambient center glow */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 50% 34%, rgba(var(--t-accent-rgb),0.18), transparent 60%)",
                }}
              />

              {/* interactive cursor sheen */}
              <div
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: "var(--sheen, 0)",
                  background:
                    "radial-gradient(280px circle at var(--mx, 50%) var(--my, 35%), rgba(var(--t-light-rgb),0.16), transparent 65%)",
                }}
              />

              {/* monogram ring with counter-rotating tick ring */}
              <div className="relative flex h-24 w-24 items-center justify-center">
                <div
                  className="pointer-events-none absolute -inset-2 animate-spin-slow rounded-full border border-dashed"
                  style={{ borderColor: "rgba(var(--t-accent-rgb),0.28)" }}
                />
                <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.48)] bg-[rgba(var(--t-soft-rgb),0.45)] shadow-[0_0_28px_rgba(var(--t-accent-rgb),0.16)]">
                  <span className="font-playfair gold-text text-3xl">UNC</span>
                </div>
              </div>

              <p className="font-playfair relative mt-6 text-center text-lg text-[var(--t-cream-bright)]">
                Udbhav N<br />Chandragiri
              </p>
              <p className="relative mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-[var(--t-accent-deep)]">
                {profile.title}
              </p>

              <div className="absolute bottom-0 left-0 right-0 border-t border-[rgba(var(--t-accent-rgb),0.18)] bg-[rgba(var(--t-soft-rgb),0.68)] px-4 py-3 backdrop-blur-sm">
                <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-[var(--t-muted-2)]">
                  <MapPin className="h-3 w-3 text-[var(--t-accent)]" />
                  Mangaluru, India
                </p>
              </div>
            </div>
          </div>

          {/* floating academic badge */}
          <div
            className="pointer-events-none absolute right-0 top-6 z-20 flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[10px] backdrop-blur-md md:right-2 md:top-12"
            style={{
              borderColor: "rgba(var(--t-accent-rgb),0.34)",
              background: "rgba(var(--t-soft-rgb),0.78)",
              color: "var(--t-accent-light)",
              boxShadow: "0 10px 28px rgba(0,0,0,0.45)",
            }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--t-accent-light)] shadow-[0_0_8px_var(--t-accent-light)]" />
            3rd year · CSE (Data Science)
          </div>

          {/* rotator switcher pill */}
          <div
            role="group"
            aria-label="Hero background rotator style"
            className="absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border p-1 backdrop-blur-xl md:bottom-2"
            style={{
              background: "rgba(var(--t-soft-rgb),0.68)",
              borderColor: "rgba(var(--t-accent-rgb),0.24)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.45)",
            }}
          >
            {ROTATOR_MODES.map(({ id, label, Icon }) => {
              const active = rotatorMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setRotatorMode(id)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ${
                    active
                      ? "text-[var(--t-on-accent)]"
                      : "text-[rgba(var(--t-cream-rgb),0.68)] hover:text-[var(--t-accent-light)]"
                  }`}
                  style={
                    active
                      ? {
                          background: "linear-gradient(135deg, var(--t-accent-light) 0%, var(--t-accent) 100%)",
                          boxShadow: "0 2px 12px rgba(var(--t-accent-rgb),0.35)",
                        }
                      : undefined
                  }
                >
                  <Icon className="h-3 w-3" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
