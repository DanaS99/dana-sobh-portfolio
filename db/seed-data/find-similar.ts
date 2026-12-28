// Starting data for the database. npm run db:seed copies it in; the live site reads the database, not this file.

export type Lang = "en" | "ar";

export const page = {
  metaTitle: "Find Similar Creators",
  title: "Finding creators who feel like the one you already love",
  lead: "A brand picks one creator. The product suggests others with similar content, in English or Arabic.",
  facts: [
    { label: "My role", value: "Led the feature, interface to database" },
    { label: "Built with", value: ".NET, SQL Server, OpenAI embeddings, Next.js" },
  ],
  problem:
    "Keyword search only finds creators who use the same words. Two cooking channels can be a perfect match and share no words at all, especially when one is in Arabic and the other in English.",
  steps: [
    { name: "Read", text: "Take the creator’s description and recent video titles" },
    { name: "Embed", text: "Turn that text into numbers that represent its meaning" },
    { name: "Compare", text: "Find the creators whose numbers are closest, and rank them" },
  ],
  demoTitle: "See it work",
  demoLead: "Pick a search. The closest meanings light up, whatever the language.",
  demoNote: "A simplified picture, not live data.",
  rejected: {
    intro:
      "I expected more text to give better matches, so I built a second version and tested both on the same searches.",
    kept: { title: "Short text, kept", text: "As good overall, simpler, and better for Arabic creators" },
    dropped: {
      title: "Longer text, rejected",
      text: "Added tags and categories, often in English, which hurt Arabic matches",
    },
  },
  learned:
    "Test each language separately, because an average can hide that one group got worse. The test also showed where the next improvement is: comparing individual videos, not adding more text about the channel.",
};

// Topics on the map: label, x %, y %, language. Every 5 topics belong to one search below.
export const topics: { label: string; x: number; y: number; lang: Lang }[] = [
  { label: "Home cooking", x: 8, y: 12, lang: "en" },
  { label: "طبخ منزلي", x: 21, y: 8, lang: "ar" },
  { label: "Meal prep", x: 6, y: 40, lang: "en" },
  { label: "وصفات سريعة", x: 20, y: 48, lang: "ar" },
  { label: "Street food", x: 9, y: 66, lang: "en" },

  { label: "Home workouts", x: 36, y: 45, lang: "en" },
  { label: "لياقة", x: 47, y: 58, lang: "ar" },
  { label: "Yoga", x: 28, y: 72, lang: "en" },
  { label: "Running", x: 36, y: 91, lang: "en" },
  { label: "تمارين", x: 46, y: 84, lang: "ar" },

  { label: "Game reviews", x: 48, y: 9, lang: "en" },
  { label: "ألعاب", x: 66, y: 10, lang: "ar" },
  { label: "PC builds", x: 47, y: 32, lang: "en" },
  { label: "Streaming", x: 58, y: 45, lang: "en" },
  { label: "Esports", x: 68, y: 33, lang: "en" },

  { label: "City guides", x: 60, y: 64, lang: "en" },
  { label: "سفر", x: 78, y: 62, lang: "ar" },
  { label: "Budget travel", x: 59, y: 91, lang: "en" },
  { label: "Hiking", x: 71, y: 94, lang: "en" },
  { label: "فنادق", x: 80, y: 84, lang: "ar" },

  { label: "Skincare", x: 80, y: 13, lang: "en" },
  { label: "مكياج", x: 94, y: 9, lang: "ar" },
  { label: "Hair care", x: 94, y: 36, lang: "en" },
  { label: "عناية بالبشرة", x: 82, y: 44, lang: "ar" },
  { label: "Perfume", x: 93, y: 58, lang: "en" },
];

// Searches: label, language, and where the search lands on the map.
export const queries: { label: string; lang: Lang; x: number; y: number }[] = [
  { label: "easy dinner ideas", lang: "en", x: 14, y: 29 },
  { label: "تمارين في البيت", lang: "ar", x: 38, y: 68 },
  { label: "gaming setup", lang: "en", x: 57, y: 24 },
  { label: "weekend in Beirut", lang: "en", x: 69, y: 77 },
  { label: "روتين العناية بالبشرة", lang: "ar", x: 88, y: 27 },
];

export const TOPICS_PER_QUERY = 5;
