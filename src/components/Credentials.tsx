"use client";

import { Award, GraduationCap, Languages } from "lucide-react";
import { certifications, education, languages, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";

export default function Credentials() {
  const t = useT();
  const head = "flex items-center gap-2 mono text-xs text-faint uppercase tracking-wider";
  return (
    <section className="max-w-6xl mx-auto px-6 pb-20 md:pb-28">
      <Reveal>
        <div className="card grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
          <div className="p-6 md:p-7">
            <p className={head}>
              <GraduationCap size={14} /> {t(ui.labels.education)}
            </p>
            <p className="mt-4 font-semibold">{t(education.course)}</p>
            <p className="text-muted text-sm mt-1">
              {education.school} · {education.period}
            </p>
          </div>
          <div className="p-6 md:p-7">
            <p className={head}>
              <Award size={14} /> {t(ui.labels.certifications)}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm text-muted">
              {certifications.map((c, i) => (
                <li key={i}>{t(c)}</li>
              ))}
            </ul>
          </div>
          <div className="p-6 md:p-7">
            <p className={head}>
              <Languages size={14} /> {t(ui.labels.languages)}
            </p>
            <ul className="mt-4 space-y-1.5 text-sm">
              {languages.map((l, i) => (
                <li key={i} className="flex justify-between gap-4">
                  <span>{t(l.name)}</span>
                  <span className="text-muted">{t(l.level)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
