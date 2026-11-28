import { useEffect, useState } from "react";
import { ArrowRight, Download, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile } from "../data/content";
import ParticleSphere from "./ParticleSphere";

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

  return (
    <section
      id="home"
      className="hero-grain relative flex min-h-svh items-center overflow-hidden px-6 pb-20 pt-32 md:px-16"
    >
      {/* ambient glows */}
      <div
        className="pointer-events-none absolute -right-40 top-0 h-[720px] w-[720px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(212,175,122,0.10) 0%, rgba(212,175,122,0.03) 45%, transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[420px] w-[420px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(168,107,61,0.10) 0%, transparent 70%)",
        }}
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 md:grid-cols-2">
        <div>
          <span className="eyebrow">{profile.eyebrow}</span>

          <h1 className="font-playfair mt-4 text-5xl leading-[1.05] tracking-tight text-[#e9e3d5] md:text-7xl">
            {profile.heroHeadline}{" "}
            <span className="gold-text">{profile.name}</span>
          </h1>

          <div className="mt-5 flex h-8 items-center">
            <span className="font-playfair caret text-xl italic text-[#e8b4a0] md:text-2xl">
              {typed}
            </span>
          </div>

          <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-[#a89f8f] md:text-base">
            {profile.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="font-playfair group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-[0.08em] text-[#0f0d0b] transition-all duration-300 hover:brightness-110"
              style={{
                background: "linear-gradient(135deg, #e8d4a0 0%, #d4af7a 100%)",
                boxShadow: "0 10px 34px rgba(212,175,122,0.28)",
              }}
            >
              View Work
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.resume.replace(/^\//, "")}`}
              download
              className="font-playfair inline-flex items-center gap-2 rounded-full border border-[rgba(212,175,122,0.4)] px-6 py-3 text-sm uppercase tracking-[0.08em] text-[#d4af7a] transition-all duration-300 hover:border-[#d4af7a] hover:bg-[rgba(212,175,122,0.07)]"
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
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(212,175,122,0.22)] text-[#e9e3d5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d4af7a] hover:bg-[rgba(212,175,122,0.1)] hover:text-[#d4af7a]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="ml-1 font-mono text-[11px] tracking-wide text-[#a89f8f] transition-colors hover:text-[#d4af7a]"
            >
              {profile.phone}
            </a>
          </div>
        </div>

        {/* portrait / signature card */}
        <div className="relative flex h-[420px] items-center justify-center md:h-[520px]">
          <ParticleSphere className="pointer-events-none absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 md:h-[780px] md:w-[780px] md:-translate-y-[54%]" />

          <div
            className="pointer-events-none absolute h-[380px] w-[380px] animate-spin-slow rounded-full border border-dashed md:h-[460px] md:w-[460px]"
            style={{ borderColor: "rgba(212,175,122,0.18)" }}
          />

          <div
            className="animate-float relative z-10 flex h-[340px] w-[260px] flex-col items-center justify-center overflow-hidden rounded-2xl border md:h-[390px] md:w-[300px]"
            style={{
              borderColor: "rgba(212,175,122,0.35)",
              background:
                "linear-gradient(160deg, #2a2115 0%, #1a1611 45%, #0f0d0b 100%)",
              boxShadow:
                "0 30px 80px rgba(0,0,0,0.65), inset 0 1px 0 rgba(232,212,160,0.15)",
            }}
          >
            <span className="pointer-events-none absolute left-3 top-3 h-5 w-5 border-l border-t border-[#d4af7a]" />
            <span className="pointer-events-none absolute right-3 top-3 h-5 w-5 border-r border-t border-[#d4af7a]" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-5 w-5 border-b border-l border-[#d4af7a]" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-5 w-5 border-b border-r border-[#d4af7a]" />

            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 35%, rgba(212,175,122,0.16), transparent 62%)",
              }}
            />

            <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[rgba(212,175,122,0.4)]">
              <span className="font-playfair gold-text text-3xl">UNC</span>
            </div>

            <p className="font-playfair mt-6 text-center text-lg text-[#e9e3d5]">
              Udbhav N<br />Chandragiri
            </p>
            <p className="mt-2 font-sans text-[10px] uppercase tracking-[0.28em] text-[#a86b3d]">
              {profile.title}
            </p>

            <div className="absolute bottom-0 left-0 right-0 border-t border-[rgba(212,175,122,0.18)] bg-[rgba(15,13,11,0.6)] px-4 py-3">
              <p className="flex items-center justify-center gap-1.5 font-mono text-[10px] text-[#a89f8f]">
                <MapPin className="h-3 w-3 text-[#d4af7a]" />
                Mangaluru, India
              </p>
            </div>
          </div>

          <div
            className="pointer-events-none absolute right-2 top-10 rounded-full border px-3 py-1 font-mono text-[10px] md:right-6"
            style={{
              borderColor: "rgba(212,175,122,0.3)",
              background: "rgba(15,13,11,0.7)",
              color: "#d4af7a",
            }}
          >
            3rd year · CSE (Data Science)
          </div>
        </div>
      </div>
    </section>
  );
}
