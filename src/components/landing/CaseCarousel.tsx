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
            className="glass grid w-[min(92vw,40rem)] shrink-0 snap-start overflow-hidden rounded-3xl sm:grid-cols-2"
          >
            <div className="relative h-56 sm:h-full sm:min-h-64">
              <Image src={item.image} alt={item.alt} fill className="object-cover" sizes="(min-width: 640px) 20rem, 92vw" />
            </div>
            <div className="flex flex-col justify-center p-5">
              <h3 className="font-display text-lg text-white">{item.title}</h3>
              <dl className="mt-4 space-y-3 text-sm leading-6">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-500">Было</dt>
                  <dd className="text-slate-300">{item.was}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-cyan-200/80">Сделали</dt>
                  <dd className="text-slate-300">{item.made}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-amber-100/80">Стало</dt>
                  <dd className="text-slate-200">{item.became}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}