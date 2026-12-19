"use client";

import { ArrowRight, Download, MapPin } from "lucide-react";
import { CV_URL, GITHUB_URL, LINKEDIN_URL, NAME, metrics, profile, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import { GithubIcon, LinkedinIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Hero() {
  const t = useT();

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="hero-glow" />
      <div className="hero-dots" />

      <div className="relative max-w-6xl mx-auto px-6 pt-36 md:pt-44 pb-20 md:pb-24">
        <Reveal>
          <a
            href="#contact"
            className="inline-flex items-center gap-2.5 rounded-full border border-[color:var(--border-strong)] bg-surface/70 backdrop-blur px-3.5 py-1.5 text-sm text-muted hover:text-fg transition-colors"
          >
            <span className="pulse-dot" />
            {t(ui.hero.available)}
            <ArrowRight size={14} />
          </a>
        </Reveal>

        <Reveal delay={80}>
          <p className="mt-8 mono text-sm text-muted">
            {NAME} · {t(profile.role)}
          </p>
          <h1 className="mt-4 text-[2.6rem] max-[359px]:text-[2.25rem] leading-[1.05] sm:text-6xl md:text-7xl font-semibold tracking-[-0.035em] max-w-4xl gradient-text">
            {t(profile.headline)}
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-2xl">
            {t(profile.tagline)}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-primary">
              {t(ui.hero.cta_contact)}
              <ArrowRight size={16} />
            </a>
            <a href={t(CV_URL)} download className="btn btn-ghost">
              <Download size={16} />
              {t(ui.hero.cta_cv)}
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="btn btn-ghost px-3">
              <LinkedinIcon size={17} />
            </a>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" className="btn btn-ghost px-3">
              <GithubIcon size={17} />
            </a>
            <span className="inline-flex items-center gap-1.5 text-sm text-faint ml-1">
              <MapPin size={14} />
              {t(profile.location)}
            </span>
          </div>
        </Reveal>

        <Reveal delay={320}>
          <dl className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 rounded-2xl border border-border bg-surface/60 backdrop-blur overflow-hidden">
            {metrics.map((m, i) => (
              <div
                key={i}
                className={`p-5 max-[359px]:p-4 md:p-6 border-border ${i % 2 === 1 ? "border-l" : ""} ${
                  i >= 2 ? "border-t md:border-t-0" : ""
                } ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="text-2xl md:text-3xl font-semibold tracking-tight">{t(m.value)}</dt>
                <dd className="mt-1.5 text-sm text-muted leading-snug">{t(m.label)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
