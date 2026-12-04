"use client";

import { useRef } from "react";
import Image from "next/image";
import { content } from "@/content";

export function CaseCarousel() {
  const scroller = useRef<HTMLDivElement>(null);

  function move(direction: -1 | 1) {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-case]");
    const distance = (card?.offsetWidth ?? 320) + 16;
    node.scrollBy({ left: direction * distance, behavior: "smooth" });
  }

  return (
    <div className="mt-8">
      <div className="mb-4 flex justify-end gap-2">
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10"
          aria-label="Предыдущий кейс"
          onClick={() => move(-1)}
        >
          ←
        </button>
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/10"
          aria-label="Следующий кейс"
          onClick={() => move(1)}
        >
          →
        </button>
      </div>
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Кейсы ASIMO"
      >
        {content.cases.items.map((item) => (
          <article
            key={item.title}
            data-case
            className="glass w-[min(82vw,22rem)] shrink-0 snap-start overflow-hidden rounded-3xl"
          >
            <Image src={item.image} alt={item.alt} width={640} height={360} className="h-44 w-full object-cover" />
            <div className="p-5">
              <h3 className="font-display text-lg text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}