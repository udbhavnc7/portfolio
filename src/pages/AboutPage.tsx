import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import BackLink from "../components/BackLink";
import Journey from "../components/Journey";
import Certifications from "../components/Certifications";
import Reveal from "../components/Reveal";
import { about, profile } from "../data/content";

export default function AboutPage() {
  return (
    <main className="px-6 pb-10 pt-32 md:px-16">
      <div className="mx-auto max-w-7xl">
        <BackLink />

        <div className="mt-10 grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
          <div>
            <span className="eyebrow">More about me</span>
            <h1 className="font-playfair mt-4 text-4xl leading-[1.08] tracking-tight text-[var(--t-cream-bright)] md:text-6xl">
              I&apos;m Udbhav, a
              <br />
              <span className="gold-text">software engineer</span>
            </h1>

            <div className="mt-8 flex flex-col gap-5">
              <p className="font-sans text-sm leading-relaxed text-[var(--t-muted-2)] md:text-[15px]">
                I&apos;m <span className="text-[var(--t-cream-bright)]">{profile.name}</span>, a third-year
                Computer Science Engineering (Data Science) student focused on building
                AI-powered, full-stack and mobile applications. My core stack spans{" "}
                <span className="text-[var(--t-accent)]">
                  React, TypeScript, Python, Node.js, FastAPI
                </span>{" "}
                and modern data layers like PostgreSQL, Firebase and Supabase.
              </p>
              {about.body.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 20)}
                  className="font-sans text-sm leading-relaxed text-[var(--t-muted)] md:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.resume}
                download
                className="font-playfair rounded-full px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--t-on-accent)] transition-transform hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg,var(--t-accent-light),var(--t-accent))" }}
              >
                Download resume
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="font-playfair rounded-full border border-[rgba(var(--t-accent-rgb),0.4)] px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--t-accent)] transition-colors hover:bg-[rgba(var(--t-accent-rgb),0.08)]"
              >
                Get in touch
              </a>
            </div>
          </div>

          <Reveal delay={80}>
            <div className="card-surface p-6 md:p-8">
              <p className="font-playfair text-[10px] uppercase tracking-[0.24em] text-[var(--t-accent-deep)]">
                Quick facts
              </p>
              <div className="mt-5 flex flex-col gap-4">
                <p className="flex items-start gap-2.5 font-sans text-xs text-[var(--t-muted-2)]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--t-accent)]" />
                  {profile.location}
                </p>
                <p className="flex items-start gap-2.5 font-sans text-xs text-[var(--t-muted-2)]">
                  <Mail className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--t-accent)]" />
                  {profile.email}
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 font-sans text-xs text-[var(--t-muted-2)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <Github className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--t-accent)]" />
                  github.com/{profile.githubUser}
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 font-sans text-xs text-[var(--t-muted-2)] transition-colors hover:text-[var(--t-accent)]"
                >
                  <Linkedin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-[var(--t-accent)]" />
                  linkedin.com/in/udbhav-n-c
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[rgba(var(--t-accent-rgb),0.14)] pt-6">
                {[
                  { label: "Degree", value: "B.E. CSE" },
                  { label: "Year", value: "3rd" },
                  { label: "Speciality", value: "Data Science" },
                  { label: "Focus", value: "AI & Full-Stack" },
                ].map((fact) => (
                  <div key={fact.label}>
                    <p className="font-playfair text-sm text-[var(--t-cream-bright)]">{fact.value}</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--t-muted-dim)]">
                      {fact.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Journey />
      <Certifications />
    </main>
  );
}
