"use client";

import { useState } from "react";
import type { ScoringDemo, Weight } from "@/db/queries";

type Weights = Record<Weight, number>;

/** Weighted average of the three signals, 0 to 100. */
function score(c: ScoringDemo["creators"][number], w: Weights) {
  const sum = w.topic + w.country + w.language;
  if (sum === 0) return 0;
  return Math.round((c.topic * w.topic + c.country * w.country + c.language * w.language) / sum);
}

export function RankingDemo({
  creators,
  sliders,
  title,
  lead,
  note,
}: Pick<ScoringDemo, "creators" | "sliders"> & { title: string; lead: string; note: string }) {
  const [weights, setWeights] = useState<Weights>(
    () => Object.fromEntries(sliders.map((s) => [s.key, s.start])) as Weights,
  );

  const ranking = creators
    .map((c) => ({ ...c, score: score(c, weights) }))
    .sort((a, b) => b.score - a.score);

  return (
    <section className="flex flex-wrap gap-x-16 gap-y-10 pt-[72px]">
      <div className="min-w-0 flex-[1_1_320px]">
        <h2 className="m-0 mb-2 text-[28px] leading-[1.25] font-semibold">{title}</h2>
        <p className="m-0 mb-6 text-ink-3">{lead}</p>
        <div className="flex flex-col gap-5">
          {sliders.map((s) => (
            <label key={s.key} className="block font-medium">
              <span className="flex justify-between">
                <span>{s.label}</span>
                <span className="tabular-nums">{weights[s.key]}</span>
              </span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={weights[s.key]}
                onChange={(e) => setWeights((w) => ({ ...w, [s.key]: Number(e.target.value) }))}
                className="m-0 h-11 w-full cursor-pointer accent-brand"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="flex min-w-0 flex-[1.5_1_460px] flex-col gap-2.5">
        <ol className="m-0 flex list-none flex-col gap-2.5 p-0" aria-label="Ranking">
          {ranking.map((c) => (
            <li key={c.id} className="rounded-[10px] bg-white px-6 py-5">
              <div className="flex items-baseline justify-between gap-5">
                <div className="text-xl font-semibold">{c.name}</div>
                <div className="text-[26px] font-bold tabular-nums">{c.score}</div>
              </div>
              <div className="pb-3 text-base text-ink-3">{c.note}</div>
              <div aria-hidden="true" className="h-2 rounded bg-track">
                <div className="h-2 rounded bg-brand" style={{ width: `${c.score}%` }} />
              </div>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-1.5 text-[15px] text-muted">{note}</p>
      </div>
    </section>
  );
}
