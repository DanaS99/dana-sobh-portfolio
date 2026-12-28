import type { Metadata } from "next";
import { Fragment } from "react";
import { getPageList, getPageText, getProject, getSearchMap, textOf } from "@/db/queries";
import { ProjectFacts, ProjectHero, ProjectShell, SideSection, projectH2 } from "@/components/project";
import { SearchMap } from "@/components/SearchMap";

const PAGE = "find-similar";

export async function generateMetadata(): Promise<Metadata> {
  const texts = await getPageText(PAGE);
  return { title: textOf(texts, PAGE, "metaTitle"), description: textOf(texts, PAGE, "lead") };
}

export default async function FindSimilarPage() {
  const [texts, facts, steps, queries, influsense] = await Promise.all([
    getPageText(PAGE),
    getPageList(PAGE, "facts"),
    getPageList(PAGE, "steps"),
    getSearchMap(),
    getProject("influsense"),
  ]);
  const t = (key: string) => textOf(texts, PAGE, key);

  return (
    <ProjectShell>
      <ProjectHero title={t("title")} lead={t("lead")} />
      <ProjectFacts facts={facts} partOf={influsense} />

      <SideSection title="The problem" first>
        <p className="m-0">{t("problem")}</p>
      </SideSection>

      <section className="pt-16">
        <h2 className={`${projectH2} mb-6`}>How it works</h2>
        <ol className="m-0 flex list-none flex-wrap items-stretch gap-3 p-0">
          {steps.map((s, i) => (
            <Fragment key={s.label}>
              {i > 0 && (
                // The cards stack below 768px, so the arrow points down there.
                <li aria-hidden="true" className="flex w-full flex-none justify-center self-center md:w-auto">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 28 28"
                    fill="none"
                    stroke="#1F45D6"
                    strokeWidth="2"
                    className="rotate-90 md:rotate-0"
                  >
                    <path d="M4 14h19M16 7l7 7-7 7" />
                  </svg>
                </li>
              )}
              <li className="flex-[1_1_200px] rounded-[10px] bg-white p-[22px]">
                <div className="font-semibold">{s.label}</div>
                <div className="text-base text-ink-3">{s.text}</div>
              </li>
            </Fragment>
          ))}
        </ol>
      </section>

      <section className="pt-[72px]">
        <h2 className={`${projectH2} mb-2`}>{t("demoTitle")}</h2>
        <p className="m-0 mb-6 text-ink-3">{t("demoLead")}</p>
        <SearchMap queries={queries} note={t("demoNote")} />
      </section>

      <SideSection title="The idea I rejected">
        <div className="flex flex-col gap-6">
          <p className="m-0">{t("rejectedIntro")}</p>
          <div className="flex flex-wrap gap-3">
            <div className="flex-[1_1_230px] rounded-[10px] bg-brand p-[22px] text-white">
              <div className="text-xl font-semibold">{t("keptTitle")}</div>
              <div className="pt-1.5 text-base">{t("keptText")}</div>
            </div>
            <div className="flex-[1_1_230px] rounded-[10px] bg-white p-[22px] text-ink">
              <div className="text-xl font-semibold">{t("droppedTitle")}</div>
              <div className="pt-1.5 text-base text-ink-3">{t("droppedText")}</div>
            </div>
          </div>
        </div>
      </SideSection>

      <SideSection title="What I learned">
        <p className="m-0">{t("learned")}</p>
      </SideSection>
    </ProjectShell>
  );
}
