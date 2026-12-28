// Pictures on the home page feature cards. Made-up data, hidden from screen readers.

const nearby = [
  { label: "طبخ منزلي", x: 24, y: 24, lang: "ar" },
  { label: "Home cooking", x: 74, y: 20, lang: "en" },
  { label: "وصفات سريعة", x: 80, y: 64, lang: "ar" },
  { label: "Meal prep", x: 27, y: 76, lang: "en" },
] as const;

const faraway = [
  { label: "PC builds", x: 55, y: 90, lang: "en" },
  { label: "Yoga", x: 10, y: 50, lang: "en" },
  { label: "سفر", x: 50, y: 8, lang: "ar" },
] as const;

const center = { x: 50, y: 47 };

const chip =
  "absolute -translate-x-1/2 -translate-y-1/2 rounded-md px-[13px] py-1.5 text-base font-medium whitespace-nowrap";

export function SimilarPreview() {
  return (
    <div aria-hidden="true" className="relative mb-2.5 h-[280px] overflow-hidden rounded-[14px] bg-brand">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {nearby.map((t) => (
          <line
            key={t.label}
            x1={center.x}
            y1={center.y}
            x2={t.x}
            y2={t.y}
            stroke="#F2B705"
            strokeWidth={2.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {nearby.map((t) => (
        <div
          key={t.label}
          lang={t.lang}
          dir={t.lang === "ar" ? "rtl" : undefined}
          className={`${chip} bg-white text-brand-dark`}
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
        >
          {t.label}
        </div>
      ))}
      {faraway.map((t) => (
        <div
          key={t.label}
          lang={t.lang}
          dir={t.lang === "ar" ? "rtl" : undefined}
          className={`${chip} bg-brand text-on-brand-muted`}
          style={{ left: `${t.x}%`, top: `${t.y}%` }}
        >
          {t.label}
        </div>
      ))}
      <div
        className="absolute h-[58px] w-[58px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
        style={{ left: `${center.x}%`, top: `${center.y}%` }}
      />
    </div>
  );
}

const scores = [
  { name: "Beirut Food Walks", score: 84 },
  { name: "Everyday Arabic Kitchen", score: 76 },
  { name: "Comedy from Tripoli", score: 63 },
];

export function ScorePreview() {
  return (
    <div aria-hidden="true" className="relative mb-2.5 h-[280px] overflow-hidden rounded-[14px] bg-ink">
      <div className="absolute inset-0 flex flex-col justify-center gap-3 px-[13%]">
        {scores.map((s) => (
          <div key={s.name} className="rounded-[9px] bg-white px-[18px] py-[13px]">
            <div className="flex justify-between gap-4 font-semibold">
              <span>{s.name}</span>
              <span>{s.score}</span>
            </div>
            <div className="mt-2 h-[7px] rounded bg-track">
              <div className="h-[7px] rounded bg-brand" style={{ width: `${s.score}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
