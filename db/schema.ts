// The database tables, written in TypeScript.
// After changing this file: npm run db:generate (writes the SQL migration), then npm run db:migrate.
import { relations, sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  primaryKey,
  smallint,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

// Shared columns. Every editable row records when it last changed.
const id = () => integer().primaryKey().generatedAlwaysAsIdentity();
const sortOrder = () => smallint().notNull().default(0);
const updatedAt = () =>
  timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date());

export const lang = pgEnum("lang", ["en", "ar"]);
export const featureSize = pgEnum("feature_size", ["large", "small"]);
export const scoringWeight = pgEnum("scoring_weight", ["topic", "country", "language"]);

// ---------------------------------------------------------------- Home page

/** One row only: the intro, contact details and links. */
export const siteSettings = pgTable(
  "site_settings",
  {
    id: smallint().primaryKey().default(1),
    name: text().notNull(),
    role: text().notNull(), // The big headline.
    roleHighlight: text(), // Part of the headline to mark in yellow, if any.
    introText: text().notNull(),
    email: text().notNull(),
    githubUrl: text().notNull(),
    linkedinUrl: text(),
    cvPath: text(),
    availableFrom: text(), // Empty means the site doesn't show a start date.
    contactText: text().notNull(),
    updatedAt: updatedAt(),
  },
  (t) => [check("site_settings_single_row", sql`${t.id} = 1`)],
);

/** InfluSense and the AI Resume Analyzer. */
export const projects = pgTable(
  "projects",
  {
    id: id(),
    slug: text().notNull(),
    label: text(), // Small line above the title, e.g. "Side project".
    title: text().notNull(),
    text: text().notNull(),
    stack: text(), // Tech list.
    note: text(), // e.g. "Pictures are illustrations with made-up data."
    url: text(), // Live site.
    demoUrl: text(),
    codeUrl: text(),
    image: text(),
    imageAlt: text(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [uniqueIndex("projects_slug_idx").on(t.slug)],
);

/** The features of one project: two large cards with their own page, two small cards. */
export const features = pgTable(
  "features",
  {
    id: id(),
    projectId: integer()
      .notNull()
      .references(() => projects.id, { onDelete: "cascade" }),
    slug: text().notNull(),
    title: text().notNull(),
    text: text().notNull(),
    role: text().notNull(), // e.g. "Led the feature. Embeddings, vector search, .NET"
    highlight: text(),
    href: text(), // Its own page, if it has one.
    size: featureSize().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [
    uniqueIndex("features_slug_idx").on(t.slug),
    index("features_project_idx").on(t.projectId, t.sortOrder),
  ],
);

export const experience = pgTable("experience", {
  id: id(),
  period: text().notNull(), // e.g. "Sep 2025 to now", or "Education"
  title: text().notNull(),
  text: text().notNull(),
  points: text().array().notNull().default(sql`'{}'::text[]`), // Optional bullet list under the text.
  sortOrder: sortOrder(),
  updatedAt: updatedAt(),
});

export const skillGroups = pgTable("skill_groups", {
  id: id(),
  name: text().notNull(),
  items: text().notNull(),
  sortOrder: sortOrder(),
  updatedAt: updatedAt(),
});

// ---------------------------------------------------------------- Project pages

/** Single pieces of page text, such as a title or a paragraph. Adding one needs no new column. */
export const pageText = pgTable(
  "page_text",
  {
    page: text().notNull(), // "find-similar" or "scoring"
    key: text().notNull(), // e.g. "title", "lead", "problem"
    value: text().notNull(),
    updatedAt: updatedAt(),
  },
  (t) => [primaryKey({ columns: [t.page, t.key] })],
);

/** Short lists on a page: the facts row ("My role", "Built with") and the "How it works" steps. */
export const pageListItems = pgTable(
  "page_list_items",
  {
    id: id(),
    page: text().notNull(),
    list: text().notNull(), // "facts" or "steps"
    label: text().notNull(),
    text: text().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [index("page_list_items_idx").on(t.page, t.list, t.sortOrder)],
);

// Find Similar Creators: the search map. Positions are % of the map's width and height.

export const searchQueries = pgTable(
  "search_queries",
  {
    id: id(),
    label: text().notNull(),
    lang: lang().notNull(),
    x: smallint().notNull(),
    y: smallint().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [check("search_queries_on_map", sql`${t.x} between 0 and 100 and ${t.y} between 0 and 100`)],
);

/** Each topic belongs to the search it lights up for. */
export const searchTopics = pgTable(
  "search_topics",
  {
    id: id(),
    queryId: integer()
      .notNull()
      .references(() => searchQueries.id, { onDelete: "cascade" }),
    label: text().notNull(),
    lang: lang().notNull(),
    x: smallint().notNull(),
    y: smallint().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [
    check("search_topics_on_map", sql`${t.x} between 0 and 100 and ${t.y} between 0 and 100`),
    index("search_topics_query_idx").on(t.queryId),
  ],
);

// AI creator scoring: the four steps, the sliders and the made-up creators.

export const scoringSteps = pgTable("scoring_steps", {
  id: id(),
  name: text().notNull(),
  what: text().notNull(),
  risk: text().notNull(),
  fix: text().notNull(),
  sortOrder: sortOrder(),
  updatedAt: updatedAt(),
});

export const scoringSliders = pgTable(
  "scoring_sliders",
  {
    key: scoringWeight().primaryKey(),
    label: text().notNull(),
    start: smallint().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [check("scoring_sliders_start", sql`${t.start} between 0 and 100`)],
);

/** Made-up creators. Each signal is a 0 to 100 match for the brief. */
export const creators = pgTable(
  "creators",
  {
    id: id(),
    name: text().notNull(),
    note: text().notNull(),
    topic: smallint().notNull(),
    country: smallint().notNull(),
    language: smallint().notNull(),
    sortOrder: sortOrder(),
    updatedAt: updatedAt(),
  },
  (t) => [
    check(
      "creators_signals",
      sql`${t.topic} between 0 and 100 and ${t.country} between 0 and 100 and ${t.language} between 0 and 100`,
    ),
  ],
);

// ---------------------------------------------------------------- Contact form (Phase 5)

export const messages = pgTable(
  "messages",
  {
    id: id(),
    name: text().notNull(),
    email: text().notNull(),
    body: text().notNull(),
    // A one-way hash of the sender's IP, for rate limits. The IP itself is never stored.
    senderHash: text().notNull(),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
    readAt: timestamp({ withTimezone: true }),
  },
  (t) => [
    check("messages_lengths", sql`length(${t.name}) <= 100 and length(${t.email}) <= 200 and length(${t.body}) <= 3000`),
    index("messages_created_idx").on(t.createdAt),
    index("messages_sender_idx").on(t.senderHash, t.createdAt),
  ],
);

// ---------------------------------------------------------------- Relations
// Used by db.query (nested reads). They describe the foreign keys above to Drizzle and don't change the database.

export const projectsRelations = relations(projects, ({ many }) => ({ features: many(features) }));
export const featuresRelations = relations(features, ({ one }) => ({
  project: one(projects, { fields: [features.projectId], references: [projects.id] }),
}));
export const searchQueriesRelations = relations(searchQueries, ({ many }) => ({ topics: many(searchTopics) }));
export const searchTopicsRelations = relations(searchTopics, ({ one }) => ({
  query: one(searchQueries, { fields: [searchTopics.queryId], references: [searchQueries.id] }),
}));
