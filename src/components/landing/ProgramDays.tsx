"use client";

import { useState } from "react";
import { content } from "@/content";

export function ProgramDays() {
  const [current, setCurrent] = useState(0);

  return (
    <div className="mt-10">
      <div role="tablist" aria-label="Дни интенсива" className="grid gap-2 sm:grid-cols-3">
        {content.program.days.map((item, index) => {
          const selected = index === current;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${item.id}`}
              onClick={() => setCurrent(index)}
              className={`rounded-full px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 ${
                selected ? "bg-cyan-300/15 text-cyan-100 ring-1 ring-cyan-300/30" : "glass text-slate-300"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>
      {content.program.days.map((item, index) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={index !== current}
          className="glass mt-4 rounded-3xl p-5 sm:p-8"
        >
          <h3 className="font-display text-2xl text-white">{item.title}</h3>
          <ul className="mt-5 space-y-3 text-sm text-slate-300">
            {item.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
                {point}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm font-medium text-cyan-100">{item.outcome}</p>
        </div>
      ))}
    </div>
  );
}
