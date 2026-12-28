import Image from "next/image";
import Link from "next/link";
import {
  contact,
  experience,
  influsense,
  intro,
  links,
  nav,
  resumeAnalyzer,
  skills,
} from "@/content/home";
import { ScorePreview, SimilarPreview } from "@/components/previews";
import { ButtonLink, Placeholder, sectionTitle } from "@/components/ui";

const wrap = "mx-auto box-border max-w-[1200px] px-5 sm:px-7";
const previews = { "find-similar": SimilarPreview, scoring: ScorePreview };

export default function Home() {
  return (
    <>
      {/* Intro */}
      <header className="bg-brand text-white">
        <div className={`${wrap} pb-[72px]`}>
          {/* Stays on one line on a phone: smaller text and gaps below 640px. */}
          <nav aria-label="Main" className="flex flex-nowrap justify-end gap-x-[clamp(12px,3.4vw,28px)] py-[22px] text-base sm:text-lg">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="py-2.5 whitespace-nowrap text-white no-underline hover:text-on-brand">
                {n.label}
              </a>
            ))}
          </nav>
          <h1 className="m-0 pt-9 pb-5 text-[clamp(64px,12.5vw,164px)] leading-[0.92] font-bold tracking-[-0.05em]">
            {intro.name}
          </h1>
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-7">
            <div className="max-w-[640px] flex-[1_1_460px]">
              <p className="m-0 text-[28px] leading-[1.25] font-semibold">{intro.role}</p>
              <p className="mt-2.5 mb-0 text-xl leading-normal text-on-brand">{intro.text}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={links.cv} variant="light" download="Dana-Sobh-CV.pdf">
                Download CV
              </ButtonLink>
              <ButtonLink href={links.github} variant="outline">
                GitHub
              </ButtonLink>
              {links.linkedin ? (
                <ButtonLink href={links.linkedin} variant="outline">
                  LinkedIn
                </ButtonLink>
              ) : (
                <Placeholder>[YOUR LINKEDIN]</Placeholder>
              )}
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Projects */}
        <section id="projects" className={`${wrap} py-[88px]`}>
          <h2 className={`${sectionTitle} pb-9`}>Projects</h2>

          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6 border-t border-line pt-9 pb-10">
            <div className="min-w-0 max-w-[720px] flex-[1_1_520px]">
              <h3 className="m-0 text-[clamp(36px,5vw,60px)] leading-[1.05] font-bold tracking-[-0.03em]">
                {influsense.name}
              </h3>
              <p className="mt-3.5 mb-0 text-[21px] leading-normal text-ink-2">{influsense.text}</p>
              <div className="pt-2.5 text-base text-muted">{influsense.stack}</div>
            </div>
            <ButtonLink href={influsense.url} variant="solid">
              Visit the live site
            </ButtonLink>
          </div>

          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1 pb-6">
            <div className="text-[21px] font-semibold">What I worked on</div>
            <div className="text-base text-muted">{influsense.note}</div>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-x-10 gap-y-[52px]">
            {influsense.large.map((f) => {
              const Preview = previews[f.id as keyof typeof previews];
              return (
                <article key={f.id} className="flex min-w-0 flex-col gap-2.5">
                  <Preview />
                  <h4 className="m-0 text-[23px] leading-[1.2] font-bold tracking-[-0.015em]">
                    <Link href={f.href} className="text-ink no-underline hover:text-brand">
                      {f.title}
                    </Link>
                  </h4>
                  <p className="m-0 text-ink-2">{f.text}</p>
                  <p className="m-0 rounded-lg bg-tint px-[18px] py-3.5">{f.highlight}</p>
                  <div className="text-base text-muted">{f.role}</div>
                  <Link href={f.href} className="self-start py-2.5 font-semibold">
                    How I built it<span className="sr-only">: {f.title}</span>
                  </Link>
                </article>
              );
            })}
          </div>

          <div className="mt-[52px] grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-x-10 gap-y-7">
            {influsense.small.map((f) => (
              <div key={f.title} className="min-w-0 border-t border-line pt-5">
                <h4 className="m-0 mb-1.5 text-xl leading-[1.25] font-bold">{f.title}</h4>
                <p className="m-0 mb-1.5 text-ink-2">{f.text}</p>
                <div className="text-base text-muted">{f.role}</div>
              </div>
            ))}
          </div>

          <article className="mt-[72px] flex flex-wrap items-center gap-x-10 gap-y-6 border-t border-line pt-10">
            <div className="relative aspect-[16/10] min-w-0 max-w-[580px] flex-[1_1_440px] overflow-hidden rounded-[14px] bg-white">
              <Image
                src={resumeAnalyzer.image}
                alt={resumeAnalyzer.imageAlt}
                fill
                sizes="(min-width: 1000px) 580px, 100vw"
                className="object-cover object-left-top"
              />
            </div>
            <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-2">
              <h3 className="m-0 text-[34px] leading-[1.15] font-bold tracking-[-0.02em]">{resumeAnalyzer.title}</h3>
              <p className="m-0 text-ink-2">{resumeAnalyzer.text}</p>
              <div className="text-base text-muted">{resumeAnalyzer.meta}</div>
              <div className="flex flex-wrap gap-x-8">
                <a href={resumeAnalyzer.demo} className="py-2.5 font-semibold">
                  Try the demo
                </a>
                <a href={resumeAnalyzer.code} className="py-2.5 font-semibold">
                  See the code
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* Experience */}
        <section id="experience" className="bg-white">
          <div className={`${wrap} py-[88px]`}>
            <h2 className={`${sectionTitle} pb-8`}>Experience</h2>
            {experience.map((e) => (
              <div key={e.title} className="flex flex-wrap gap-x-10 gap-y-1 border-t border-line py-[22px]">
                <div className="flex-[1_1_190px] text-muted">{e.when}</div>
                <div className="min-w-0 flex-[3_1_420px]">
                  <h3 className="m-0 text-[21px] font-semibold">{e.title}</h3>
                  <p className="m-0 pt-1 text-ink-2">{e.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className={`${wrap} py-[88px]`}>
          <h2 className={`${sectionTitle} pb-8`}>Skills</h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-10 gap-y-8">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="m-0 mb-1.5 text-xl font-semibold">{s.group}</h3>
                <div className="text-ink-2">{s.items}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Contact */}
      <footer id="contact" className="bg-brand text-white">
        <div className={`${wrap} py-20`}>
          <h2 className={`${sectionTitle} pb-3`}>Contact</h2>
          <p className="m-0 mb-5 text-[21px] leading-normal text-on-brand">
            {contact.text}{" "}
            {links.availableFrom ? (
              <span className="text-white">Available from {links.availableFrom}.</span>
            ) : (
              <Placeholder small>[AVAILABLE FROM]</Placeholder>
            )}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-3">
            <a href={`mailto:${links.email}`} className="py-2 text-2xl break-all text-white hover:text-on-brand">
              {links.email}
            </a>
            <div className="flex flex-wrap items-center gap-x-7">
              <a href={links.github} className="py-2.5 text-white hover:text-on-brand">
                GitHub
              </a>
              {links.linkedin ? (
                <a href={links.linkedin} className="py-2.5 text-white hover:text-on-brand">
                  LinkedIn
                </a>
              ) : (
                <span>[YOUR LINKEDIN]</span>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
