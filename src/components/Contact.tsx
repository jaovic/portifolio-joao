"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { CV_URL, EMAIL, LINKEDIN_URL, PHONE_DISPLAY, WHATSAPP_URL, ui } from "@/data/content";
import { useT } from "@/lib/i18n";
import { LinkedinIcon, WhatsappIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  const t = useT();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable: ignore */
    }
  };

  const row =
    "card group flex items-center gap-3 p-4 sm:gap-4 sm:p-5 hover:border-[color:var(--border-strong)]";

  return (
    <section id="contact" className="max-w-6xl mx-auto px-6 py-20 md:py-28 scroll-mt-20">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8 md:p-14">
          <div className="hero-glow opacity-80" />
          <div className="relative grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-14 items-start">
            <div>
              <p className="eyebrow">{t(ui.sections.contact)}</p>
              <h2 className="mt-4 text-3xl md:text-[2.6rem] leading-[1.1] font-semibold tracking-tight">
                {t(ui.contact.title)}
              </h2>
              <p className="mt-5 text-muted text-lg leading-relaxed">{t(ui.contact.body)}</p>
              <a href={t(CV_URL)} download className="btn btn-primary mt-8">
                <Download size={16} />
                {t(ui.hero.cta_cv)}
              </a>
            </div>

            <div className="space-y-3">
              <div className={row}>
                <span className="grid shrink-0 place-items-center h-10 w-10 rounded-xl bg-accent-soft text-accent">
                  <Mail size={18} />
                </span>
                <a href={`mailto:${EMAIL}`} className="flex-1 min-w-0">
                  <p className="text-xs text-faint">E-mail</p>
                  <p className="truncate max-sm:whitespace-normal max-sm:wrap-anywhere hover:text-accent transition-colors">
                    {EMAIL.split("@")[0]}@<wbr />
                    {EMAIL.split("@")[1]}
                  </p>
                </a>
                <button
                  onClick={copy}
                  aria-label={t(ui.labels.copy)}
                  title={t(ui.labels.copy)}
                  className="h-9 w-9 shrink-0 grid place-items-center rounded-lg border border-border text-muted hover:text-fg transition-colors"
                >
                  {copied ? <Check size={15} className="text-accent" /> : <Copy size={15} />}
                </button>
              </div>
              {copied && <p className="text-xs text-accent pl-1">{t(ui.labels.copied)}</p>}

              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={row}>
                <span className="grid shrink-0 place-items-center h-10 w-10 rounded-xl bg-accent-soft text-accent">
                  <WhatsappIcon size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-faint">WhatsApp</p>
                  <p className="group-hover:text-accent transition-colors">{PHONE_DISPLAY}</p>
                </div>
              </a>

              <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className={row}>
                <span className="grid shrink-0 place-items-center h-10 w-10 rounded-xl bg-accent-soft text-accent">
                  <LinkedinIcon size={17} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-faint">LinkedIn</p>
                  <p className="truncate max-sm:whitespace-normal max-sm:wrap-anywhere group-hover:text-accent transition-colors">
                    in/joao-victor-martins-silva
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
