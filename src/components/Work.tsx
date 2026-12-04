"use client";

import { Check } from "lucide-react";
import { caseStudies, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";
import Section from "./Section";
import Spotlight from "./Spotlight";

export default function Work() {
  const t = useT();
  return (
    <Section id="work" label={t(ui.nav.work)} title={t(ui.sections.work)} intro={t(ui.labels.proprietary)}>
      <div className="grid md:grid-cols-2 gap-5">
        {caseStudies.map((c, i) => (
          <Reveal key={i} delay={(i % 2) * 80}>
            <Spotlight className="h-full p-7 md:p-8 flex flex-col">
              <div className="relative flex flex-col h-full">
                <div className="flex items-center justify-between gap-3">
                  <span className="mono text-xs text-faint">0{i + 1}</span>
                  <span className="mono text-xs text-muted">{c.tag}</span>
                </div>
                <h3 className="mt-4 text-xl md:text-2xl font-semibold tracking-tight leading-snug">
                  {t(c.title)}
                </h3>

                <p className="mt-5 eyebrow text-[0.68rem]">{t(ui.labels.problem)}</p>
                <p className="mt-2 text-muted leading-relaxed">{t(c.problem)}</p>

                <p className="mt-5 eyebrow text-[0.68rem]">{t(ui.labels.solution)}</p>
                <ul className="mt-2 space-y-2">
                  {t(c.solution).map((s, j) => (
                    <li key={j} className="flex gap-2.5 text-[0.95rem] leading-relaxed">
                      <Check size={16} className="text-accent mt-1 shrink-0" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 flex flex-wrap gap-1.5">
                  {c.stack.map((s) => (
                    <span key={s} className="tag">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
