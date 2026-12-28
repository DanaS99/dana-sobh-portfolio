// Copies the site text from db/seed-data/*.ts into the database.
//   npm run db:seed            fills an empty database, and stops if there is already content
//   npm run db:seed -- --reset replaces all content with the files (contact messages are kept)
//
// Everything runs in one transaction: if any insert fails, nothing changes.
import nextEnv from "@next/env";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as home from "../db/seed-data/home.ts";
import * as findSimilar from "../db/seed-data/find-similar.ts";
import * as scoring from "../db/seed-data/scoring.ts";
import * as s from "../db/schema.ts";

nextEnv.loadEnvConfig(process.cwd());
const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL is missing. Copy .env.example to .env.local.");
  process.exit(1);
}

const reset = process.argv.includes("--reset");
const client = postgres(url, { max: 1, onnotice: () => {} });
const db = drizzle(client, { schema: s, casing: "snake_case" });

/** Numbers each item 0, 1, 2... so the database keeps the order of the files. */
const ordered = <T extends object>(items: T[]) => items.map((item, i) => ({ ...item, sortOrder: i }));

/** Turns { title: "...", lead: "..." } into page_text rows. */
const textRows = (page: string, values: Record<string, string>) =>
  Object.entries(values).map(([key, value]) => ({ page, key, value }));

// Every table with site content. Contact messages are not here, so a reset never deletes them.
const contentTables = [
  "site_settings",
  "features",
  "projects",
  "experience",
  "skill_groups",
  "page_text",
  "page_list_items",
  "search_topics",
  "search_queries",
  "scoring_steps",
  "scoring_sliders",
  "creators",
];

try {
  const [{ rows }] = await db.select({ rows: count() }).from(s.siteSettings);
  if (rows > 0 && !reset) {
    console.log("The database already has content, so nothing was changed.");
    console.log("To replace it with the text in db/seed-data/*.ts, run: npm run db:seed -- --reset");
    process.exit(0);
  }

  await db.transaction(async (tx) => {
    if (reset) {
      await tx.execute(`truncate ${contentTables.join(", ")} restart identity cascade`);
    }

    // Home page
    await tx.insert(s.siteSettings).values({
      name: home.intro.name,
      role: home.intro.role,
      roleHighlight: home.intro.roleHighlight,
      introText: home.intro.text,
      email: home.links.email,
      githubUrl: home.links.github,
      linkedinUrl: home.links.linkedin,
      cvPath: home.links.cv,
      availableFrom: home.links.availableFrom,
      contactText: home.contact.text,
    });

    const [influsense] = await tx
      .insert(s.projects)
      .values({
        slug: "influsense",
        label: home.influsense.label,
        title: home.influsense.name,
        text: home.influsense.text,
        stack: home.influsense.stack,
        note: home.influsense.note,
        url: home.influsense.url,
        sortOrder: 0,
      })
      .returning({ id: s.projects.id });

    const ra = home.resumeAnalyzer;
    await tx.insert(s.projects).values({
      slug: "resume-analyzer",
      label: ra.label,
      title: ra.title,
      text: ra.text,
      stack: ra.meta,
      image: ra.image,
      imageAlt: ra.imageAlt,
      demoUrl: ra.demo,
      codeUrl: ra.code,
      sortOrder: 1,
    });

    const smallSlugs = ["snapchat", "chatbot-watchlists"];
    await tx.insert(s.features).values([
      ...home.influsense.large.map((f, i) => ({
        projectId: influsense.id,
        slug: f.id,
        title: f.title,
        text: f.text,
        role: f.role,
        highlight: f.highlight,
        href: f.href,
        size: "large" as const,
        sortOrder: i,
      })),
      ...home.influsense.small.map((f, i) => ({
        projectId: influsense.id,
        slug: smallSlugs[i],
        title: f.title,
        text: f.text,
        role: f.role,
        size: "small" as const,
        sortOrder: i,
      })),
    ]);

    await tx
      .insert(s.experience)
      .values(ordered(home.experience.map((e) => ({
          period: e.when,
          title: e.title,
          text: e.text,
          points: "points" in e ? e.points : [],
        })),));
    await tx.insert(s.skillGroups).values(ordered(home.skills.map((g) => ({ name: g.group, items: g.items }))));

    // Find Similar Creators page
    const fp = findSimilar.page;
    await tx.insert(s.pageText).values(
      textRows("find-similar", {
        metaTitle: fp.metaTitle,
        title: fp.title,
        lead: fp.lead,
        problem: fp.problem,
        demoTitle: fp.demoTitle,
        demoLead: fp.demoLead,
        demoNote: fp.demoNote,
        rejectedIntro: fp.rejected.intro,
        keptTitle: fp.rejected.kept.title,
        keptText: fp.rejected.kept.text,
        droppedTitle: fp.rejected.dropped.title,
        droppedText: fp.rejected.dropped.text,
        learned: fp.learned,
      }),
    );
    await tx.insert(s.pageListItems).values([
      ...ordered(fp.facts.map((f) => ({ page: "find-similar", list: "facts", label: f.label, text: f.value }))),
      ...ordered(fp.steps.map((st) => ({ page: "find-similar", list: "steps", label: st.name, text: st.text }))),
    ]);

    // The map. In the file, every 5 topics belong to one search; in the database each topic points to it.
    const queryRows = await tx
      .insert(s.searchQueries)
      .values(ordered(findSimilar.queries))
      .returning({ id: s.searchQueries.id });
    await tx.insert(s.searchTopics).values(
      findSimilar.topics.map((t, i) => ({
        ...t,
        queryId: queryRows[Math.floor(i / findSimilar.TOPICS_PER_QUERY)].id,
        sortOrder: i % findSimilar.TOPICS_PER_QUERY,
      })),
    );

    // AI creator scoring page
    const sp = scoring.page;
    await tx.insert(s.pageText).values(
      textRows("scoring", {
        metaTitle: sp.metaTitle,
        title: sp.title,
        lead: sp.lead,
        stepsTitle: sp.stepsTitle,
        stepsLead: sp.stepsLead,
        rankingTitle: sp.rankingTitle,
        rankingLead: sp.rankingLead,
        rankingNote: sp.rankingNote,
        slowQueryTitle: sp.slowQuery.title,
        slowQueryText: sp.slowQuery.text,
      }),
    );
    await tx
      .insert(s.pageListItems)
      .values(ordered(sp.facts.map((f) => ({ page: "scoring", list: "facts", label: f.label, text: f.value }))));
    await tx.insert(s.scoringSteps).values(ordered(scoring.steps));
    await tx.insert(s.scoringSliders).values(ordered(scoring.sliders));
    await tx.insert(s.creators).values(ordered(scoring.creators));
  });

  // Report what is in each table now.
  const tables = {
    site_settings: s.siteSettings,
    projects: s.projects,
    features: s.features,
    experience: s.experience,
    skill_groups: s.skillGroups,
    page_text: s.pageText,
    page_list_items: s.pageListItems,
    search_queries: s.searchQueries,
    search_topics: s.searchTopics,
    scoring_steps: s.scoringSteps,
    scoring_sliders: s.scoringSliders,
    creators: s.creators,
    messages: s.messages,
  };
  console.log(reset ? "Content replaced with the files." : "Database filled from the files.");
  for (const [name, table] of Object.entries(tables)) {
    const [{ n }] = await db.select({ n: count() }).from(table);
    console.log(`  ${name.padEnd(16)} ${n}`);
  }
} catch (error) {
  console.error("Seed failed, nothing was changed:", error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  await client.end();
}
