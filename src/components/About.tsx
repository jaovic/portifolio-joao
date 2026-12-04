"use client";

import { ShieldCheck } from "lucide-react";
import { profile, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function About() {
  const t = useT();
  const [lead, ...rest] = t(profile.summary);

  return (
    <section id="about" className="max-w-6xl mx-auto px-6 py-16 md:py-20 scroll-mt-20">
      <div className="grid md:grid-cols-[200px_1fr] gap-6 md:gap-12">
        <Reveal>
          <p className="eyebrow">{t(ui.sections.about)}</p>
        </Reveal>
        <Reveal delay={80}>
          <p className="text-2xl md:text-3xl leading-snug font-medium tracking-tight">{lead}</p>
          <div className="mt-6 space-y-4 text-muted text-lg leading-relaxed max-w-3xl">
            {rest.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-faint">
            <ShieldCheck size={15} className="text-accent" />
            LGPD · Bug bounty · CTF
          </p>
        </Reveal>
      </div>
    </section>
  );
}
