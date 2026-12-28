// Every read the pages make from the database. Pages call these and never write SQL themselves.
//
// Caching: each function is "use cache" with the "max" lifetime, so pages are built once and then
// served from the cache, without a database call per visit. If the database is down, visitors still
// get the last copy. Each function has a tag; after an edit, the admin page refreshes just that tag
// (see cacheTags below).
import "server-only";
import { asc, eq, and } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./index";
import * as s from "./schema";

/** One tag per kind of content. Phase 4 calls updateTag(cacheTags.x) after saving x. */
export const cacheTags = {
  settings: "settings",
  projects: "projects",
  features: "features",
  experience: "experience",
  skills: "skills",
  pageText: "page-text",
  pageLists: "page-lists",
  searchMap: "search-map",
  scoring: "scoring",
} as const;

type Tag = (typeof cacheTags)[keyof typeof cacheTags];

function cached(tag: Tag) {
  cacheLife("max");
  cacheTag(tag);
}

export type Page = "find-similar" | "scoring";
export type Lang = (typeof s.lang.enumValues)[number];
export type Weight = (typeof s.scoringWeight.enumValues)[number];

// ---------------------------------------------------------------- Home page

export async function getSettings() {
  "use cache";
  cached(cacheTags.settings);
  const [row] = await db.select().from(s.siteSettings).limit(1);
  if (!row) throw new Error("site_settings is empty. Run: npm run db:seed");
  return row;
}

export async function getProject(slug: "influsense" | "resume-analyzer") {
  "use cache";
  cached(cacheTags.projects);
  const [row] = await db.select().from(s.projects).where(eq(s.projects.slug, slug)).limit(1);
  if (!row) throw new Error(`Project "${slug}" is missing. Run: npm run db:seed`);
  return row;
}

/** The features of one project, split into the large and the small cards. */
export async function getFeatures(projectSlug: string) {
  "use cache";
  cached(cacheTags.features);
  cacheTag(cacheTags.projects); // The join reads projects too.
  const rows = await db
    .select({ feature: s.features })
    .from(s.features)
    .innerJoin(s.projects, eq(s.projects.id, s.features.projectId))
    .where(eq(s.projects.slug, projectSlug))
    .orderBy(asc(s.features.sortOrder), asc(s.features.id));
  const features = rows.map((r) => r.feature);
  return {
    large: features.filter((f) => f.size === "large"),
    small: features.filter((f) => f.size === "small"),
  };
}

export async function getExperience() {
  "use cache";
  cached(cacheTags.experience);
  return db.select().from(s.experience).orderBy(asc(s.experience.sortOrder), asc(s.experience.id));
}

export async function getSkills() {
  "use cache";
  cached(cacheTags.skills);
  return db.select().from(s.skillGroups).orderBy(asc(s.skillGroups.sortOrder), asc(s.skillGroups.id));
}

// ---------------------------------------------------------------- Project pages

/** All single pieces of text on one page, as { key: value }. */
export async function getPageText(page: Page) {
  "use cache";
  cached(cacheTags.pageText);
  const rows = await db.select().from(s.pageText).where(eq(s.pageText.page, page));
  return Object.fromEntries(rows.map((r) => [r.key, r.value])) as Record<string, string>;
}

/** Reads one key from getPageText, and says clearly which one is missing. */
export function textOf(texts: Record<string, string>, page: Page, key: string) {
  const value = texts[key];
  if (value === undefined) throw new Error(`page_text "${page}.${key}" is missing. Run: npm run db:seed`);
  return value;
}

export async function getPageList(page: Page, list: "facts" | "steps") {
  "use cache";
  cached(cacheTags.pageLists);
  return db
    .select({ label: s.pageListItems.label, text: s.pageListItems.text })
    .from(s.pageListItems)
    .where(and(eq(s.pageListItems.page, page), eq(s.pageListItems.list, list)))
    .orderBy(asc(s.pageListItems.sortOrder), asc(s.pageListItems.id));
}

/** The searches on the Find Similar map, each with the topics it lights up. */
export async function getSearchMap() {
  "use cache";
  cached(cacheTags.searchMap);
  const queries = await db.query.searchQueries.findMany({
    columns: { id: true, label: true, lang: true, x: true, y: true },
    orderBy: [asc(s.searchQueries.sortOrder), asc(s.searchQueries.id)],
    with: {
      topics: {
        columns: { id: true, label: true, lang: true, x: true, y: true },
        orderBy: [asc(s.searchTopics.sortOrder), asc(s.searchTopics.id)],
      },
    },
  });
  return queries;
}

export type SearchQuery = Awaited<ReturnType<typeof getSearchMap>>[number];

export async function getScoringDemo() {
  "use cache";
  cached(cacheTags.scoring);
  const [steps, sliders, creators] = await Promise.all([
    db.select().from(s.scoringSteps).orderBy(asc(s.scoringSteps.sortOrder), asc(s.scoringSteps.id)),
    db.select().from(s.scoringSliders).orderBy(asc(s.scoringSliders.sortOrder)),
    db.select().from(s.creators).orderBy(asc(s.creators.sortOrder), asc(s.creators.id)),
  ]);
  return { steps, sliders, creators };
}

export type ScoringDemo = Awaited<ReturnType<typeof getScoringDemo>>;
