"use client";

import { stackGroups, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Stack() {
  const t = useT();
  return (
    <Section id="stack" label={t(ui.nav.stack)} title={t(ui.sections.stack)}>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stackGroups.map((g, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="card h-full p-6">
              <p className="mono text-xs text-faint uppercase tracking-wider">{t(g.title)}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-border bg-surface-2 px-2.5 py-1 text-sm"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
