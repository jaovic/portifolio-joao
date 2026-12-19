"use client";

import { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { CV_URL, ui } from "@/data/content";
import { useLang, useT } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const links = [
  { id: "expertise", label: ui.nav.expertise },
  { id: "work", label: ui.nav.work },
  { id: "experience", label: ui.nav.experience },
  { id: "stack", label: ui.nav.stack },
  { id: "contact", label: ui.nav.contact },
];

export default function Nav() {
  const t = useT();
  const { locale, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const iconBtn =
    "h-9 min-w-9 px-2 inline-flex items-center justify-center rounded-lg border border-border text-muted hover:text-fg hover:border-[color:var(--border-strong)] transition-colors";

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-[color:var(--bg)]/80 backdrop-blur-xl border-b border-border"
          : "border-b border-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid place-items-center h-8 w-8 rounded-lg bg-accent text-accent-fg mono text-xs font-bold">
            JV
          </span>
          <span className="hidden sm:inline">João Victor</span>
        </a>

        <ul className="hidden md:flex items-center gap-7 text-sm text-muted">
          {links.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className="hover:text-fg transition-colors">
                {t(l.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button onClick={toggleLang} aria-label="Toggle language" className={`${iconBtn} mono text-xs`}>
            {locale === "pt" ? "EN" : "PT"}
          </button>
          <button onClick={toggleTheme} aria-label="Toggle theme" className={iconBtn}>
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <a
            href={t(CV_URL)}
            download
            className="hidden sm:inline-flex max-[374px]:hidden! whitespace-nowrap btn btn-primary h-9 px-3.5 text-sm"
          >
            <Download size={15} />
            {t(ui.hero.cta_cv)}
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            className={`md:hidden ${iconBtn}`}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="md:hidden px-6 pb-5 pt-1 flex flex-col gap-1 text-muted">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className="block py-2 hover:text-fg transition-colors"
              >
                {t(l.label)}
              </a>
            </li>
          ))}
          <li className="pt-2 sm:hidden">
            <a href={t(CV_URL)} download className="btn btn-primary w-full justify-center">
              <Download size={15} />
              {t(ui.hero.cta_cv)}
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
