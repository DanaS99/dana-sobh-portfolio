import type { Metadata } from "next";
import { page } from "@/content/scoring";
import { ProjectFacts, ProjectHero, ProjectShell, SideSection, projectH2 } from "@/components/project";
import { RankingDemo } from "@/components/RankingDemo";
import { RequestSteps } from "@/components/RequestSteps";

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.lead,
};

export default function ScoringPage() {
  return (
    <ProjectShell>
      <ProjectHero title={page.title} lead={page.lead} />
      <ProjectFacts facts={page.facts} />

      <section className="pt-16">
        <h2 className={`${projectH2} mb-2`}>{page.stepsTitle}</h2>
        <p className="m-0 mb-6 text-ink-3">{page.stepsLead}</p>
        <RequestSteps />
      </section>

      <RankingDemo title={page.rankingTitle} lead={page.rankingLead} note={page.rankingNote} />

      <SideSection title={page.slowQuery.title}>
        <p className="m-0">{page.slowQuery.text}</p>
      </SideSection>
    </ProjectShell>
  );
}
