import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { getExperience, getFeatures, getProject, getSettings, getSkills } from "@/db/queries";

// Layout from the redesign sketch (Claude Design canvas "Portfolio redesign sketch", 28 Dec 2026).
const wrap = "mx-auto box-border max-w-[1200px] px-5 sm:px-6";
const label = "font-mono text-[13px] tracking-[0.04em] uppercase";
const button =
  "inline-flex min-h-[50px] box-border items-center rounded-[10px] px-[22px] text-base font-semibold no-underline";
const solid = `${button} bg-brand text-white hover:bg-brand-dark hover:text-white`;
const outline = `${button} border border-border bg-white text-ink hover:border-ink hover:text-ink`;

// The menu is part of the page layout, not editable text, so it stays in code.
const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

/** "Led the feature. Embeddings, vector search, .NET" → the role tag and the tech line. */
function splitRole(role: string) {
  const i = role.indexOf(". ");
  return i === -1 ? { tag: role, tech: "" } : { tag: role.slice(0, i), tech: role.slice(i + 2) };
}

/** The headline, with one part marked in yellow if the database names it. */
function Headline({ text, highlight }: { text: string; highlight: string | null }) {
  const i = highlight ? text.indexOf(highlight) : -1;
  if (!highlight || i === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="bg-[linear-gradient(transparent_62%,var(--color-accent)_62%)]">{highlight}</span>
      {text.slice(i + highlight.length)}
    </>
  );
}

function SectionHeading({ id, n, children }: { id: string; n: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-4 border-t border-border pt-6">
      <span className="font-mono text-sm text-brand" aria-hidden="true">
        {n}
      </span>
      <h2 id={id} className="m-0 text-[32px] leading-[1.2] font-bold tracking-[-0.01em]">
        {children}
      </h2>
    </div>
  );
}

// A drawing, not live data: one search in English and Arabic, with made-up creators.
const sampleResults = [
  { initials: "EK", name: "Everyday Arabic Kitchen", lang: "AR", width: "92%" },
  { initials: "LB", name: "Lebanon Bakes", lang: "EN", width: "81%" },
  { initials: "BF", name: "Beirut Food Walks", lang: "AR", width: "68%" },
];

function SearchDrawing() {
  return (
    <figure className="m-0 min-w-0 flex-[1_1_380px] rounded-[20px] bg-white p-6 shadow-[0_1px_2px_rgba(16,21,27,0.06),0_12px_40px_rgba(16,21,27,0.08)]">
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-xl border-[1.5px] border-brand px-3.5 py-3 text-base">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="text-brand">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-4-4" />
        </svg>
        <span>Lebanese home cooking</span>
        <span className="text-on-ink-muted" aria-hidden="true">
          ·
        </span>
        <span lang="ar" dir="rtl">
          طبخ بيتي لبناني
        </span>
      </div>
      <p className={`${label} mt-5 mb-2.5 text-xs text-ink-3`}>Closest by meaning</p>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
        {sampleResults.map((r) => (
          <li key={r.name} className="flex items-center gap-3">
            <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-tint text-sm font-semibold text-brand">
              {r.initials}
            </span>
            <div className="min-w-0 flex-1">
              <div className="text-[15px] leading-snug font-semibold">{r.name}</div>
              <div className="mt-1.5 h-1.5 rounded-full bg-soft">
                <div className="h-1.5 rounded-full bg-brand" style={{ width: r.width }} />
              </div>
            </div>
            <span className="font-mono text-xs text-ink-3">{r.lang}</span>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 text-[13px] text-muted">Illustration with made-up creators.</figcaption>
    </figure>
  );
}

export default async function Home() {
  const [settings, influsense, features, resumeAnalyzer, experience, skills] = await Promise.all([
    getSettings(),
    getProject("influsense"),
    getFeatures("influsense"),
    getProject("resume-analyzer"),
    getExperience(),
    getSkills(),
  ]);
  const firstName = settings.name.split(" ")[0];
  const cv = settings.cvPath && { href: settings.cvPath, download: "Dana-Sobh-CV.pdf" };

  return (
    <>
      <header className={`${wrap} flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-6`}>
        <a href="#top" className="flex items-center gap-2.5 text-lg font-bold text-ink no-underline hover:text-ink">
          <span aria-hidden="true" className="flex size-8 items-center justify-center rounded-lg bg-brand text-sm text-white">
            DS
          </span>
          {settings.name}
        </a>
        {/* Stays on one line on a phone: smaller gaps below 640px. */}
        <nav aria-label="Main" className="flex flex-nowrap gap-x-[clamp(14px,3.4vw,24px)] text-base font-medium">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="py-2.5 whitespace-nowrap text-ink no-underline hover:text-brand">
              {n.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        {/* Intro */}
        <section className={`${wrap} flex flex-wrap items-center gap-14 pt-10 pb-24 sm:pt-14`}>
          <div className="min-w-0 flex-[999_1_560px]">
            <p className={`${label} m-0 mb-5 text-sm text-ink-3`}>Hi, I’m {firstName}</p>
            <h1 className="m-0 text-[clamp(40px,5.2vw,68px)] leading-[1.08] font-semibold tracking-[-0.02em]">
              <Headline text={settings.role} highlight={settings.roleHighlight} />
            </h1>
            <p className="mt-7 mb-0 max-w-[520px] text-ink-2">{settings.introText}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              {cv && (
                <a {...cv} className={solid}>
                  Download CV
                </a>
              )}
              <a href={settings.githubUrl} className={outline}>
                GitHub
              </a>
              {settings.linkedinUrl && (
                <a href={settings.linkedinUrl} className={outline}>
                  LinkedIn
                </a>
              )}
            </div>
          </div>
          <SearchDrawing />
        </section>

        {/* Projects */}
        <section aria-labelledby="projects" className={`${wrap} pb-24`}>
          <SectionHeading id="projects" n="01">
            Projects
          </SectionHeading>

          <article className="mt-10 rounded-3xl bg-ink p-[clamp(24px,4vw,48px)] text-white">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="min-w-0 flex-[999_1_520px]">
                {influsense.label && <p className={`${label} m-0 mb-2 text-accent`}>{influsense.label}</p>}
                <h3 className="m-0 text-[40px] leading-[1.15] font-bold tracking-[-0.01em]">{influsense.title}</h3>
                <p className="mt-3 mb-0 max-w-[640px] text-on-ink">{influsense.text}</p>
              </div>
              <div className="flex flex-[1_1_240px] flex-col items-start gap-3">
                {influsense.stack && <span className="font-mono text-[13px] text-on-ink">{influsense.stack}</span>}
                {influsense.url && (
                  <a href={influsense.url} className="py-1 text-base font-semibold text-white hover:text-accent">
                    {new URL(influsense.url).hostname.replace(/^www\./, "")} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5">
              {features.large.map((f) => {
                const { tag, tech } = splitRole(f.role);
                const body = (
                  <>
                    <span className={`${label} self-start rounded-md bg-tint px-2.5 py-1 text-xs text-brand`}>{tag}</span>
                    <h4 className="m-0 text-[26px] leading-[1.2] font-bold">{f.title}</h4>
                    <p className="m-0 text-ink-2">{f.text}</p>
                    {f.highlight && <p className="m-0 rounded-[10px] bg-accent-soft px-4 py-3.5 text-base">{f.highlight}</p>}
                    {tech && <span className="text-sm text-muted">{tech}</span>}
                    {f.href && <span className="mt-auto text-base font-semibold text-brand">Read the case study →</span>}
                  </>
                );
                const card = "flex min-w-0 flex-col gap-3.5 rounded-2xl bg-white p-7 text-ink no-underline";
                return f.href ? (
                  <Link key={f.id} href={f.href} className={`${card} hover:text-ink hover:outline-2 hover:outline-accent`}>
                    {body}
                  </Link>
                ) : (
                  <div key={f.id} className={card}>
                    {body}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-5">
              {features.small.map((f) => {
                const { tag, tech } = splitRole(f.role);
                return (
                  <div key={f.id} className="flex min-w-0 flex-col gap-2 rounded-2xl border border-ink-line p-6">
                    <span className={`${label} text-xs text-accent`}>{tag}</span>
                    <h4 className="m-0 text-xl font-bold">{f.title}</h4>
                    <p className="m-0 text-base text-on-ink">{f.text}</p>
                    {tech && <span className="text-sm text-on-ink-muted">{tech}</span>}
                  </div>
                );
              })}
            </div>
            {influsense.note && <p className="mt-6 mb-0 text-sm text-on-ink-muted">{influsense.note}</p>}
          </article>

          <article className="mt-6 flex flex-wrap items-center gap-10 rounded-3xl bg-white p-[clamp(24px,4vw,40px)]">
            {resumeAnalyzer.image && (
              <div className="relative aspect-[16/10] min-w-0 flex-[1_1_420px] overflow-hidden rounded-[14px] bg-soft">
                <Image
                  src={resumeAnalyzer.image}
                  alt={resumeAnalyzer.imageAlt ?? ""}
                  fill
                  sizes="(min-width: 1000px) 560px, 100vw"
                  className="object-cover object-left-top"
                />
              </div>
            )}
            <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-3.5">
              {resumeAnalyzer.label && (
                <span className={`${label} self-start rounded-md bg-soft px-2.5 py-1 text-xs text-ink-2`}>
                  {resumeAnalyzer.label}
                </span>
              )}
              <h3 className="m-0 text-[30px] leading-[1.2] font-bold">{resumeAnalyzer.title}</h3>
              <p className="m-0 text-ink-2">{resumeAnalyzer.text}</p>
              {resumeAnalyzer.stack && <span className="text-sm text-muted">{resumeAnalyzer.stack}</span>}
              <div className="mt-1.5 flex flex-wrap gap-3">
                {resumeAnalyzer.demoUrl && (
                  <a href={resumeAnalyzer.demoUrl} className={solid}>
                    Live demo
                  </a>
                )}
                {resumeAnalyzer.codeUrl && (
                  <a href={resumeAnalyzer.codeUrl} className={outline}>
                    Code
                  </a>
                )}
              </div>
            </div>
          </article>
        </section>

        {/* Experience */}
        <section aria-labelledby="experience" className={`${wrap} pb-24`}>
          <SectionHeading id="experience" n="02">
            Experience
          </SectionHeading>
          <div className="mt-4">
            {experience.map((e) => (
              <div key={e.id} className="flex flex-wrap gap-x-10 gap-y-2 border-b border-line-soft py-7">
                <span className="flex-[0_0_220px] pt-1 font-mono text-sm text-ink-3">{e.period}</span>
                <div className="min-w-0 flex-[1_1_480px]">
                  <h3 className="m-0 text-xl font-semibold">{e.title}</h3>
                  <p className="mt-1.5 mb-0 max-w-[720px] text-ink-2">{e.text}</p>
                  {e.points.length > 0 && (
                    <ul className="mt-3.5 mb-0 flex max-w-[720px] list-disc flex-col gap-1.5 pl-5 text-ink-2 marker:text-brand">
                      {e.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section aria-labelledby="skills" className={`${wrap} pb-24`}>
          <SectionHeading id="skills" n="03">
            Skills
          </SectionHeading>
          <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            {skills.map((s) => (
              <div key={s.id} className="rounded-2xl bg-white p-6">
                <h3 className="m-0 mb-2.5 font-mono text-[13px] font-medium text-brand">{s.name}</h3>
                <p className="m-0 text-[17px]">{s.items}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Contact */}
      <footer id="contact" className="bg-brand text-white">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-8 py-[88px]`}>
          <div className="min-w-0 flex-[999_1_520px]">
            <p className={`${label} m-0 mb-3 text-sm text-on-brand`}>04 · Contact</p>
            <h2 className="m-0 text-[clamp(32px,4vw,52px)] leading-[1.1] font-bold tracking-[-0.02em]">
              {settings.contactText}
            </h2>
            {/* Shown only when site_settings.available_from is set. */}
            {settings.availableFrom && <p className="mt-3 mb-0 text-on-brand">Available from {settings.availableFrom}.</p>}
            <a
              href={`mailto:${settings.email}`}
              className="mt-6 inline-block text-[clamp(20px,2.4vw,28px)] font-medium break-all text-white hover:text-on-brand"
            >
              {settings.email}
            </a>
          </div>
          <div className="flex flex-[1_1_200px] flex-wrap gap-x-5 text-base font-semibold">
            <a href={settings.githubUrl} className="py-2.5 text-white hover:text-on-brand">
              GitHub
            </a>
            {settings.linkedinUrl && (
              <a href={settings.linkedinUrl} className="py-2.5 text-white hover:text-on-brand">
                LinkedIn
              </a>
            )}
            {cv && (
              <a {...cv} className="py-2.5 text-white hover:text-on-brand">
                CV
              </a>
            )}
          </div>
        </div>
      </footer>
    </>
  );
}
