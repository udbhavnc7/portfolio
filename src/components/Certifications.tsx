import { Award, BadgeCheck } from "lucide-react";
import { certifications } from "../data/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-16 md:px-16 md:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Courses & credentials"
          className="mb-10"
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 70}>
              <div
                className="group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-500 hover:-translate-y-1"
                style={{
                  borderColor: "rgba(212,175,122,0.16)",
                  background:
                    "linear-gradient(150deg, rgba(43,34,22,0.55), rgba(20,17,13,0.85))",
                }}
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(circle at 90% 10%, rgba(212,175,122,0.16), transparent 55%)",
                  }}
                />
                <div className="relative z-10 flex items-start justify-between">
                  <span className="font-playfair text-3xl text-[#3a2f20]">{cert.index}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[rgba(212,175,122,0.3)] text-[#d4af7a]">
                    <BadgeCheck className="h-4 w-4" />
                  </span>
                </div>

                <h3 className="font-playfair relative z-10 mt-4 text-lg font-semibold text-[#e9e3d5]">
                  {cert.title}
                </h3>
                <p className="relative z-10 mt-1 font-sans text-xs text-[#a89f8f]">
                  {cert.issuer}
                </p>

                <p className="relative z-10 mt-4 font-playfair text-[10px] uppercase tracking-[0.2em] text-[#a86b3d]">
                  Skills covered
                </p>
                <p className="relative z-10 mt-1.5 font-sans text-[12px] text-[#c4bcae]">
                  {cert.covers.join(", ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={140}>
          <p className="mt-8 inline-flex items-center gap-2 font-sans text-[11px] text-[#7a7264]">
            <Award className="h-3.5 w-3.5 text-[#a86b3d]" />
            Certificates available on request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
