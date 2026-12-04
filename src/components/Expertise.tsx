"use client";

import { Gauge, Layers, Lock, Radio, Repeat, ShieldCheck, Webhook } from "lucide-react";
import { expertise, ui, type IconName } from "@/data/content";
import { useT } from "@/lib/i18n";
import Reveal from "./Reveal";
import Section from "./Section";
import Spotlight from "./Spotlight";

const icons: Record<IconName, typeof Gauge> = {
  repeat: Repeat,
  lock: Lock,
  webhook: Webhook,
  layers: Layers,
  gauge: Gauge,
  radio: Radio,
  shield: ShieldCheck,
};

// Bento layout: first two cards are wide on desktop
const spans = ["md:col-span-2", "", "", "", "", "md:col-span-2"];

export default function Expertise() {
  const t = useT();
  return (
    <Section id="expertise" label={t(ui.nav.expertise)} title={t(ui.sections.expertise)}>
      <div className="grid md:grid-cols-4 gap-4">
        {expertise.map((e, i) => {
          const Icon = icons[e.icon];
          return (
            <Reveal key={i} delay={i * 60} className={spans[i]}>
              <Spotlight className="h-full p-6 md:p-7">
                <div className="relative">
                  <span className="inline-grid place-items-center h-10 w-10 rounded-xl bg-accent-soft text-accent border border-[color:var(--border)]">
                    <Icon size={19} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{t(e.title)}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{t(e.desc)}</p>
                </div>
              </Spotlight>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
