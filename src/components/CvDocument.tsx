import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  NAME,
  PHONE_DISPLAY,
  caseStudies,
  certifications,
  earlierCareer,
  education,
  experience,
  languages,
  profile,
  stackGroups,
  ui,
  type Locale,
} from "@/data/content";

const strip = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");

/** Print-ready A4 résumé rendered from the same content as the site. */
export default function CvDocument({ locale }: { locale: Locale }) {
  const t = <T,>(f: Record<Locale, T>) => f[locale];
  const h = locale === "pt"
    ? { summary: "Resumo", exp: "Experiência", highlights: "Projetos em destaque", skills: "Competências", edu: "Formação", certs: "Certificações", langs: "Idiomas" }
    : { summary: "Summary", exp: "Experience", highlights: "Selected work", skills: "Skills", edu: "Education", certs: "Certifications", langs: "Languages" };

  const H = ({ children }: { children: React.ReactNode }) => (
    <h2 className="mt-5 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#047857] border-b border-[#e5e7eb] pb-1">
      {children}
    </h2>
  );

  return (
    <div className="cv bg-white text-[#111827] min-h-screen print:min-h-0">
      <style>{`
        .cv { font-size: 10.5px; line-height: 1.45; }
        .cv .page { width: 210mm; min-height: 297mm; margin: 0 auto; padding: 13mm 15mm; box-sizing: border-box; }
        .cv li, .cv section { break-inside: avoid; }
        @media print { .cv .page { padding: 12mm 15mm; min-height: 0; -webkit-box-decoration-break: clone; box-decoration-break: clone; } }
        @media screen { .cv { background: #e5e7eb; padding: 24px 0; } .cv .page { background: #fff; box-shadow: 0 2px 16px rgba(0,0,0,.12); } }
      `}</style>
      <div className="page">
        <header className="flex justify-between items-end gap-6 border-b-2 border-[#111827] pb-3">
          <div>
            <h1 className="text-[26px] font-bold tracking-tight leading-none">{NAME}</h1>
            <p className="mt-1.5 text-[12.5px] font-medium">
              {t(profile.role)} <span className="text-[#047857]">·</span> {t(profile.focus)}
            </p>
            <p className="text-[#4b5563]">{t(profile.location)}</p>
          </div>
          <div className="text-right text-[#374151] leading-[1.55]">
            <p>{EMAIL}</p>
            <p>{PHONE_DISPLAY}</p>
            <p>{strip(LINKEDIN_URL)}</p>
            <p>{strip(GITHUB_URL)}</p>
          </div>
        </header>

        <section>
          <H>{h.summary}</H>
          <p className="text-[#1f2937]">{t(profile.summary).join(" ")}</p>
        </section>

        <section>
          <H>{h.exp}</H>
          <div className="space-y-3">
            {experience.map((job) => (
              <section key={job.company}>
                <div className="flex justify-between gap-4">
                  <p className="font-semibold text-[11.5px]">
                    {job.company} <span className="font-normal text-[#4b5563]">— {t(job.role)}</span>
                  </p>
                  <p className="text-[#4b5563] whitespace-nowrap">{t(job.period)}</p>
                </div>
                <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[#1f2937]">
                  {t(job.bullets).map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <p className="mt-1 text-[#6b7280] text-[9.5px]">{job.stack.join(" · ")}</p>
              </section>
            ))}
            <p className="text-[#4b5563]">{t(earlierCareer)}</p>
          </div>
        </section>

        <section>
          <H>{h.highlights}</H>
          <ul className="list-disc pl-4 space-y-0.5 text-[#1f2937]">
            {caseStudies.map((c, i) => (
              <li key={i}>
                <span className="font-semibold">{t(c.title)}</span> — {t(c.solution).join(" ")}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <H>{h.skills}</H>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {stackGroups.map((g, i) => (
              <p key={i}>
                <span className="font-semibold">{t(g.title)}:</span>{" "}
                <span className="text-[#374151]">{g.items.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-3 gap-6">
          <section>
            <H>{h.edu}</H>
            <p className="font-semibold">{t(education.course)}</p>
            <p className="text-[#4b5563]">
              {education.school} · {education.period}
            </p>
          </section>
          <section>
            <H>{h.certs}</H>
            <ul className="text-[#374151] space-y-0.5">
              {certifications.map((c, i) => (
                <li key={i}>{t(c)}</li>
              ))}
            </ul>
          </section>
          <section>
            <H>{h.langs}</H>
            <ul className="text-[#374151] space-y-0.5">
              {languages.map((l, i) => (
                <li key={i}>
                  {t(l.name)} — {t(l.level)}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
