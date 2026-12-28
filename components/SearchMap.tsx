"use client";

import { useState } from "react";
import type { SearchQuery } from "@/db/queries";

/** Pick a search; the five topics closest in meaning light up and get a line to the search. */
export function SearchMap({ queries, note }: { queries: SearchQuery[]; note: string }) {
  const [active, setActive] = useState(0);
  const query = queries[active];
  // Each topic knows which search it belongs to (search_topics.query_id).
  const topics = queries.flatMap((q, qi) => q.topics.map((t) => ({ ...t, queryIndex: qi })));
  const near = query.topics;

  return (
    <div className="rounded-[14px] bg-brand p-5 text-white sm:p-7">
      <div className="flex flex-wrap items-center gap-2.5">
        <div className="mr-2.5 font-medium">Try a search</div>
        {queries.map((q, i) => {
          const on = i === active;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              lang={q.lang}
              dir={q.lang === "ar" ? "rtl" : undefined}
              className={`min-h-11 rounded-md border px-4 text-base ${
                on
                  ? "border-accent bg-accent text-ink"
                  : "border-on-brand-line bg-brand text-white hover:bg-white/10"
              }`}
            >
              {q.label}
            </button>
          );
        })}
      </div>

      {/* Wide map: scrolls sideways on a phone so the labels don't overlap. */}
      <div className="overflow-x-auto">
        <div className="relative mt-5 h-[410px] min-w-[940px]" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            {near.map((t) => (
              <line
                key={t.id}
                x1={query.x}
                y1={query.y}
                x2={t.x}
                y2={t.y}
                stroke="#F2B705"
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {topics.map((t) => (
            <div
              key={t.id}
              lang={t.lang}
              dir={t.lang === "ar" ? "rtl" : undefined}
              className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-[5px] px-[11px] py-1 text-[17px] leading-[1.4] whitespace-nowrap transition-colors ${
                t.queryIndex === active ? "bg-white text-brand-dark" : "bg-brand text-on-brand-muted"
              }`}
              style={{ left: `${t.x}%`, top: `${t.y}%` }}
            >
              {t.label}
            </div>
          ))}
          <div
            className="absolute h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
            style={{ left: `${query.x}%`, top: `${query.y}%` }}
          />
        </div>
      </div>

      {/* Screen readers get the result as text instead of the picture. */}
      <p className="sr-only" aria-live="polite">
        Closest topics for {query.label}: {near.map((t) => t.label).join(", ")}.
      </p>
      <p className="mt-3 mb-0 text-[15px] text-on-brand">{note}</p>
    </div>
  );
}
