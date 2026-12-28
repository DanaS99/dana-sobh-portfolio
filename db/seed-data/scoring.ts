// Starting data for the database. npm run db:seed copies it in; the live site reads the database, not this file.

export const page = {
  metaTitle: "AI creator scoring",
  title: "Turning one sentence into a fair ranking",
  lead: "A brand types one sentence and gets a ranked list of creators, with a reason for each.",
  facts: [
    { label: "My role", value: "Co-developed the scoring engine" },
    { label: "Built with", value: ".NET, SQL Server, OpenAI, Next.js" },
  ],
  stepsTitle: "One request, and what can go wrong",
  stepsLead: "Open a step to see the hard part.",
  rankingTitle: "Who should be first?",
  rankingLead:
    "The brief: Arabic cooking creators in Lebanon. Move the sliders and watch the ranking change. Turn topic down and a comedy channel wins.",
  rankingNote:
    "Made-up creators and a simplified formula. The real engine, which I co-developed, uses more signals.",
  slowQuery: {
    title: "The slow query that wasn’t slow",
    text: "Reports sometimes timed out, and the obvious fix was another index. The queries were fine. They were waiting while the database refreshed its own statistics, so we moved that to the background, in staging first.",
  },
};

export const steps = [
  {
    name: "Understand the brief",
    what: "AI turns one sentence into a topic, a country, a language and an audience size.",
    risk: "It adds things the brand never asked for, and the whole search goes the wrong way.",
    fix: "A required topic needs proof from the brief’s own words, or it doesn’t count.",
  },
  {
    name: "Search the platforms",
    what: "The system looks for creators on YouTube, Instagram, TikTok and Snapchat.",
    risk: "An English search misses the local creators a brand wants most.",
    fix: "The topic is translated for the target market, so the search speaks its language.",
  },
  {
    name: "Score each creator",
    what: "AI judges how well the content fits, next to country, language and budget.",
    risk: "The same search gives different scores on different days, and people stop trusting it.",
    fix: "The AI picks from fixed labels instead of inventing a number, and I re-run searches to compare.",
  },
  {
    name: "Show the report",
    what: "The brand sees a ranked list with a reason for every creator.",
    risk: "One slow database read turns a finished report into an error page.",
    fix: "The page loads only the data it shows, and a timed-out read is tried once more.",
  },
];

export type Weight = "topic" | "country" | "language";

export const sliders: { key: Weight; label: string; start: number }[] = [
  { key: "topic", label: "Topic", start: 70 },
  { key: "country", label: "Country", start: 50 },
  { key: "language", label: "Language", start: 50 },
];

// Made-up creators. Each signal is a 0 to 100 match for the brief.
export const creators: { name: string; note: string; topic: number; country: number; language: number }[] = [
  { name: "Everyday Arabic Kitchen", note: "Arabic cooking, based in the UAE", topic: 92, country: 30, language: 100 },
  { name: "Beirut Food Walks", note: "Lebanese food tours, in Arabic", topic: 68, country: 100, language: 90 },
  { name: "Lebanon Bakes", note: "Baking in Lebanon, in English", topic: 95, country: 100, language: 25 },
  { name: "Comedy from Tripoli", note: "Lebanese comedy, in Arabic", topic: 10, country: 100, language: 100 },
];
