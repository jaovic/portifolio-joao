"use client";

import { earlierCareer, experience, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  const t = useT();
  return (
    <Section id="experience" label={t(ui.nav.experience)} title={t(ui.sections.experience)}>
      <ol className="relative border-l border-border ml-1.5 space-y-12">
        {experience.map((job, i) => (
          <li key={job.company} className="relative pl-8 md:pl-10">
            <span
              className={`absolute -left-[7px] top-1.5 h-3 w-3 rounded-full border-2 ${
                i === 0 ? "bg-accent border-accent" : "bg-bg border-[color:var(--border-strong)]"
              }`}
            />
            <Reveal>
              <div className="grid md:grid-cols-[220px_1fr] gap-2 md:gap-10">
                <div>
                  <p className="mono text-sm text-muted">{t(job.period)}</p>
                  <p className="text-sm text-faint mt-1">{t(job.location)}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">
                    {t(job.role)} <span className="text-accent">·</span> {job.company}
                  </h3>
                  {job.note && <p className="mt-1.5 text-sm text-faint italic">{t(job.note)}</p>}
                  <ul className="mt-4 space-y-2.5 text-muted leading-relaxed">
                    {t(job.bullets).map((b, j) => (
                      <li key={j} className="flex gap-3">
                        <span className="mt-[0.7rem] h-1 w-1 rounded-full bg-faint shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.stack.map((s) => (
                      <span key={s} className="tag">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
        <li className="relative pl-8 md:pl-10">
          <span className="absolute -left-[5px] top-1.5 h-2 w-2 rounded-full bg-faint" />
          <Reveal>
            <div className="grid md:grid-cols-[220px_1fr] gap-2 md:gap-10">
              <p className="mono text-sm text-faint">{t(ui.labels.before)}</p>
              <p className="text-faint leading-relaxed">{t(earlierCareer)}</p>
            </div>
          </Reveal>
        </li>
      </ol>
    </Section>
  );
}
