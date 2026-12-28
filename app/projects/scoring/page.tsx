import type { Metadata } from "next";
import { getPageList, getPageText, getProject, getScoringDemo, textOf } from "@/db/queries";
import { ProjectFacts, ProjectHero, ProjectShell, SideSection, projectH2 } from "@/components/project";
import { RankingDemo } from "@/components/RankingDemo";
import { RequestSteps } from "@/components/RequestSteps";

const PAGE = "scoring";

export async function generateMetadata(): Promise<Metadata> {
  const texts = await getPageText(PAGE);
  return { title: textOf(texts, PAGE, "metaTitle"), description: textOf(texts, PAGE, "lead") };
}

export default async function ScoringPage() {
  const [texts, facts, demo, influsense] = await Promise.all([
    getPageText(PAGE),
    getPageList(PAGE, "facts"),
    getScoringDemo(),
    getProject("influsense"),
  ]);
  const t = (key: string) => textOf(texts, PAGE, key);

  return (
    <ProjectShell>
      <ProjectHero title={t("title")} lead={t("lead")} />
      <ProjectFacts facts={facts} partOf={influsense} />

      <section className="pt-16">
        <h2 className={`${projectH2} mb-2`}>{t("stepsTitle")}</h2>
        <p className="m-0 mb-6 text-ink-3">{t("stepsLead")}</p>
        <RequestSteps steps={demo.steps} />
      </section>

      <RankingDemo
        creators={demo.creators}
        sliders={demo.sliders}
        title={t("rankingTitle")}
        lead={t("rankingLead")}
        note={t("rankingNote")}
      />

      <SideSection title={t("slowQueryTitle")}>
        <p className="m-0">{t("slowQueryText")}</p>
      </SideSection>
    </ProjectShell>
  );
}
