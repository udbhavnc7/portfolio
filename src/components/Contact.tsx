import { useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { profile } from "../data/content";
import Reveal from "./Reveal";

const inputClass =
  "w-full border-b border-[rgba(var(--t-accent-rgb),0.22)] bg-transparent py-3 font-sans text-sm text-[var(--t-cream-bright)] placeholder:text-[var(--t-muted-foot)] outline-none transition-colors duration-300 focus:border-[var(--t-accent)]";

const labelClass =
  "font-playfair text-[10px] uppercase tracking-[0.22em] text-[var(--t-accent-deep)]";

const actionClass =
  "font-playfair rounded-full border border-[rgba(var(--t-accent-rgb),0.4)] px-4 py-2 text-[10px] uppercase tracking-[0.14em] text-[var(--t-accent)] transition-colors hover:bg-[rgba(var(--t-accent-rgb),0.12)]";

type Form = { name: string; phone: string; email: string; message: string };

/** Encoded `subject`/`body` pair for the enquiry, shared by mailto: and Gmail compose. */
function enquiryQuery(form: Form) {
  const subject = `Portfolio enquiry from ${form.name || "someone"}`;
  const body = [
    `Name: ${form.name}`,
    form.phone ? `Phone: ${form.phone}` : "",
    `Email: ${form.email}`,
    "",
    form.message,
  ]
    .filter(Boolean)
    .join("\n");
  return `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [form, setForm] = useState<Form>({ name: "", phone: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
    setCopied(false);
    window.location.href = `mailto:${profile.email}?${enquiryQuery(form)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-16 md:px-16 md:py-24">
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(var(--t-deep-rgb),0.14), transparent 70%)",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-16">
        {/* left: big display type */}
        <div>
          <span className="eyebrow">Contact</span>
          <div className="mt-4 hidden flex-col md:flex">
            {["LET'S", "COLLABORATE"].map((word, i) => (
              <h2
                key={word}
                className="font-playfair gold-text leading-[0.98]"
                style={{
                  fontSize: "clamp(2.2rem, 4.4vw, 3.85rem)",
                  marginLeft: i === 1 ? "0.5rem" : 0,
                }}
              >
                {word}
              </h2>
            ))}
          </div>

          <h2 className="font-playfair section-title mt-3 text-3xl md:hidden">
            Let&apos;s collaborate
          </h2>

          <p className="font-playfair mt-6 text-lg italic text-[var(--t-title-from)] md:mt-8 md:text-xl">
            Have a project in mind? Send me a message.
          </p>

          <div className="mt-8 space-y-3 border-t border-[rgba(var(--t-accent-rgb),0.16)] pt-6">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2.5 font-mono text-[11px] tracking-wide text-[var(--t-muted-2)] transition-colors hover:text-[var(--t-accent)]"
            >
              <Mail className="h-3.5 w-3.5 text-[var(--t-accent)]" />
              {profile.email}
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2.5 font-mono text-[11px] tracking-wide text-[var(--t-muted-2)] transition-colors hover:text-[var(--t-accent)]"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--t-accent)]" />
              {profile.phone}
            </a>
            <p className="flex items-center gap-2.5 font-mono text-[11px] tracking-wide text-[var(--t-muted-2)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--t-accent)]" />
              {profile.location} · available for remote work
            </p>
          </div>

          <p className="font-playfair mt-8 text-[10px] uppercase tracking-[0.25em] text-[var(--t-accent-deep)]">
            Elsewhere
          </p>
          <div className="mt-4 flex gap-3">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(var(--t-accent-rgb),0.22)] text-[var(--t-cream-bright)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--t-accent)] hover:text-[var(--t-accent)]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* right: form */}
        <Reveal>
          <form onSubmit={onSubmit} className="space-y-7">
            <div>
              <label className={labelClass} htmlFor="name">
                Full Name
              </label>
              <input
                id="name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Optional"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={3}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about the project"
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="font-playfair group inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--t-on-accent)] transition-all duration-300 hover:brightness-110"
              style={{
                background: "linear-gradient(135deg,var(--t-accent-light),var(--t-accent))",
                boxShadow: "0 10px 30px rgba(var(--t-accent-rgb),0.25)",
              }}
            >
              Send message
              <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>

            {sent ? (
              <div
                role="status"
                className="rounded-2xl border p-4"
                style={{
                  borderColor: "rgba(var(--t-accent-rgb),0.22)",
                  background: "rgba(var(--t-accent-rgb),0.05)",
                }}
              >
                <p className="font-sans text-[11px] leading-relaxed text-[var(--t-muted)]">
                  Your mail app should be opening with the message ready to send. If nothing
                  happened, your device has no mail app set up — use one of these instead:
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      profile.email
                    )}&${enquiryQuery(form)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={actionClass}
                  >
                    Open in Gmail
                  </a>
                  <button type="button" onClick={copyEmail} className={actionClass}>
                    {copied ? "Email copied" : "Copy email address"}
                  </button>
                </div>
                <p className="mt-3 font-mono text-[11px] text-[var(--t-muted-2)] select-all">
                  {profile.email}
                </p>
              </div>
            ) : (
              <p className="font-sans text-[11px] text-[var(--t-muted-dim)]">
                I typically respond within 24 hours.
              </p>
            )}

            <p className="font-rochester text-2xl text-[var(--t-accent)]">{profile.name}</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
