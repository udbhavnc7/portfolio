import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  className?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, className = "", align = "left" }: Props) {
  return (
    <Reveal className={className}>
      <span className={`eyebrow ${align === "center" ? "text-center" : ""}`}>{eyebrow}</span>
      <h2
        className={`section-title mt-3 ${
          align === "center" ? "mx-auto text-center" : ""
        }`}
      >
        {title}
      </h2>
    </Reveal>
  );
}
