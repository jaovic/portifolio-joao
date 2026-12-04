"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Locale } from "@/data/content";

type LangCtx = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggle: () => void;
};

const Ctx = createContext<LangCtx>({
  locale: "pt",
  setLocale: () => {},
  toggle: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt");

  useEffect(() => {
    const saved = localStorage.getItem("locale");
    if (saved === "pt" || saved === "en") setLocale(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const toggle = useCallback(
    () => setLocale((l) => (l === "pt" ? "en" : "pt")),
    []
  );

  return (
    <Ctx.Provider value={{ locale, setLocale, toggle }}>
      {children}
    </Ctx.Provider>
  );
}

export const useLang = () => useContext(Ctx);

/** Pick the current-locale value from a `{ pt, en }` field. */
export function useT() {
  const { locale } = useLang();
  return <T,>(field: Record<Locale, T>): T => field[locale];
}
