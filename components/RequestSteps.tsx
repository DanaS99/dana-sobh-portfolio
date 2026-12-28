"use client";

import { useState } from "react";
import type { ScoringDemo } from "@/db/queries";

const columns = [
  { key: "what", label: "What happens" },
  { key: "risk", label: "What goes wrong" },
  { key: "fix", label: "How I handled it" },
] as const;

/** Four step buttons; the chosen step shows what happens, what goes wrong and the fix. */
export function RequestSteps({ steps }: Pick<ScoringDemo, "steps">) {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-2">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={on}
              className={`min-h-16 rounded-lg border-0 px-5 py-3.5 text-left text-[19px] font-semibold ${
                on ? "bg-brand text-white" : "bg-white text-ink hover:bg-tint"
              }`}
            >
              {s.name}
            </button>
          );
        })}
      </div>
      <div className="flex min-h-[190px] flex-wrap gap-x-14 gap-y-8 pt-10" aria-live="polite">
        {columns.map((c) => (
          <div key={c.key} className="flex-[1_1_280px]">
            <h3 className="m-0 mb-2 text-lg font-semibold text-brand">{c.label}</h3>
            <p className="m-0 text-xl">{step[c.key]}</p>
          </div>
        ))}
      </div>
    </>
  );
}
