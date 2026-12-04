"use client";

import { NAME, ui } from "@/data/content";
import { useT } from "@/lib/i18n";

export default function Footer() {
  const t = useT();
  return (
    <footer className="border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row gap-2 justify-between text-sm text-faint">
        <p>
          © {new Date().getFullYear()} {NAME}
        </p>
        <p>{t(ui.footer.built)}</p>
      </div>
    </footer>
  );
}
