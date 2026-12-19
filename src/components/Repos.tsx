"use client";

import { ArrowUpRight } from "lucide-react";
import { GITHUB_URL, repos, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import { GithubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Repos() {
  const t = useT();
  return (
    <Section id="repos" label="GitHub" title={t(ui.sections.repos)}>
      <div className="grid sm:grid-cols-2 gap-4">
        {repos.map((r, i) => (
          <Reveal key={r.name} delay={(i % 2) * 60}>
            <a
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="card group h-full p-6 flex flex-col"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 mono text-sm">
                  <GithubIcon size={15} />
                  {r.name}
                </span>
                <ArrowUpRight
                  size={17}
                  className="text-faint group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </div>
              <p className="mt-3 text-muted leading-relaxed">{t(r.desc)}</p>
              <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                {r.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 py-2 -mb-2 inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
        >
          {t(ui.labels.allRepos)} <ArrowUpRight size={15} />
        </a>
      </Reveal>
    </Section>
  );
}
