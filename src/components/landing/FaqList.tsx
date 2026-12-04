"use client";

import { useState } from "react";
import { content } from "@/content";

export function FaqList() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-10 grid gap-3">
      {content.faq.items.map((item, index) => {
        const expanded = open === index;
        return (
          <div key={item.q} className="glass rounded-3xl px-5 py-4">
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 text-left text-base text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80"
              aria-expanded={expanded}
              aria-controls={`faq-${index}`}
              onClick={() => setOpen(expanded ? null : index)}
            >
              <span>{item.q}</span>
              <span className="text-cyan-300" aria-hidden>
                {expanded ? "–" : "+"}
              </span>
            </button>
            <p id={`faq-${index}`} hidden={!expanded} className="mt-3 text-sm leading-6 text-slate-300">
              {item.a}
            </p>
          </div>
        );
      })}
    </div>
  );
}
