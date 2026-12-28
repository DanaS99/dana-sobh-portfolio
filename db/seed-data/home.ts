// Starting data for the database. npm run db:seed copies it in; the live site reads the database, not this file.

export const links = {
  github: "https://github.com/DanaS99",
  cv: "/dana-sobh-cv.pdf", // public/dana-sobh-cv.pdf, made from _context/cv/dana-sobh-cv.html
  email: "danasobh164@gmail.com",
  linkedin: "https://www.linkedin.com/in/dana-sobh-a26276227/" as string | null,
  availableFrom: null as string | null, // Left off for now (Dana, 28 Dec). Set a date to show it.
};

export const intro = {
  name: "Dana Sobh",
  role: "Full-stack developer building AI-powered products.",
  roleHighlight: "AI-powered products",
  text: "From the database to the interface, with .NET and Next.js. Based in Lebanon, working remotely.",
};

export const nav = [
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const influsense = {
  name: "InfluSense",
  label: "Case Resolve Tech · 2025 to now",
  url: "https://www.influsense.tech",
  text: "An AI platform that helps brands find emerging creators on YouTube, Instagram, TikTok and Snapchat. I’m a full-stack developer on the team at Case Resolve Tech.",
  stack: ".NET, Next.js, SQL Server, Azure, OpenAI",
  note: "Pictures are illustrations with made-up data.",
  large: [
    {
      id: "find-similar",
      title: "Find Similar Creators",
      href: "/projects/find-similar",
      text: "Give it one creator a brand likes and it finds more with the same kind of content, in Arabic or English.",
      highlight:
        "I tested two versions and kept the simpler one, which worked better for Arabic creators.",
      role: "Led the feature. Embeddings, vector search, .NET",
    },
    {
      id: "scoring",
      title: "AI creator scoring",
      href: "/projects/scoring",
      text: "Scores how well each creator fits a brand’s campaign and explains the ranking.",
      highlight:
        "The AI picks from fixed labels instead of inventing a number, and I re-run searches to compare the scores.",
      role: "Co-developed. OpenAI, prompt design, evaluation, .NET",
    },
  ],
  small: [
    {
      title: "Snapchat integration",
      text: "A new platform for the product, with scoring that waits until a post’s views have settled.",
      role: "Built end to end. API integration, SQL Server, Next.js",
    },
    {
      title: "AI chatbot and watchlists",
      text: "Ask questions about a report in plain words, then follow the creators you care about.",
      role: "Led development. Tool-calling AI, .NET, Next.js",
    },
  ],
};

export const resumeAnalyzer = {
  title: "AI Resume Analyzer",
  label: "Side project",
  text: "Upload a CV and AI scores it, checks how well hiring software can read it, and suggests what to fix.",
  meta: "React, TypeScript, React Router, Puter. The picture uses a sample CV and sample scores.",
  image: "/images/resume-analyzer.png",
  imageAlt:
    "AI Resume Analyzer feedback page showing a sample CV scored 82 out of 100, with scores for tone, content and structure",
  demo: "https://ai-resume-analyzer-107-39mha.puter.site/",
  code: "https://github.com/DanaS99/ai-resume-analyzer",
};

export const experience = [
  {
    when: "Sep 2025 to now",
    title: "Full Stack & AI Developer, Case Resolve Tech",
    text: "Part of the team building InfluSense, an AI platform for finding creators, from zero.",
    points: [
      "Work across the whole product: frontend, backend and database",
      "Build AI search and scoring in Arabic and English",
      "Connect outside platforms and AI services",
      "Test features, trace problems and fix production issues",
      "Lead and mentor new developers",
    ],
  },
  {
    when: "Jun 2024 to Jan 2025",
    title: "UI/UX and Frontend Developer Intern, Lead By Tech",
    text: "Built web applications with React, Tailwind CSS and Laravel.",
  },
  {
    when: "May 2022 to Dec 2022",
    title: "Full Stack Web Developer, Reboost",
    text: "Led development of a React website template that the team could reuse on future projects.",
  },
  {
    when: "Dec 2021 to now",
    title: "Programming Instructor",
    text: "Taught more than 200 students, from children to university level, at Skillza Classes, Robomind and Al-Irfan Schools. Led a team of instructors at Skillza.",
  },
  {
    when: "Education",
    title: "Lebanese University",
    text: "Bachelor’s in Communications and Computer Network Engineering, and first year of a master’s in information systems",
  },
];

export const skills = [
  { group: "Front end", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { group: "Backend", items: "C#, .NET, Python, SQL Server" },
  { group: "AI", items: "OpenAI API, embeddings, vector search, LLM evaluation" },
  { group: "Cloud and tools", items: "Azure, GitHub Actions, Git, Sentry, Figma" },
];

export const contact = {
  text: "Open to remote full-stack and AI roles.",
};
