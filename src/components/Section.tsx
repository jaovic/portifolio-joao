import type { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
      <Reveal className="mb-12 md:mb-14 max-w-2xl">
        <p className="eyebrow mb-3">{label}</p>
        <h2 className="text-3xl md:text-[2.6rem] leading-[1.1] font-semibold tracking-tight">
          {title}
        </h2>
        {intro && <p className="mt-4 text-muted text-lg leading-relaxed">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}
