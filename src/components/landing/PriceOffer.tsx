import { content } from "@/content";

export function PriceOffer({ className = "" }: { className?: string }) {
  return (
    <article
      className={`relative overflow-hidden rounded-[28px] border border-[#e23d3d]/40 bg-[linear-gradient(145deg,rgba(226,61,61,0.22),rgba(255,255,255,0.045)_46%,rgba(46,233,208,0.08))] px-6 py-7 shadow-[0_24px_70px_rgba(120,16,24,0.22)] sm:px-8 sm:py-9 ${className}`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <p className="rounded-full bg-[#e23d3d] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-white">
          Скидка {content.offer.save}
        </p>
        <p className="text-xs uppercase tracking-[0.18em] text-red-100">до {content.offer.until}</p>
      </div>
      <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
        <p className="font-display text-3xl text-slate-500 line-through decoration-[#e23d3d] decoration-2 sm:text-4xl">
          {content.offer.fullPrice}
        </p>
        <p className="font-display text-5xl leading-none text-white sm:text-6xl">{content.offer.price}</p>
      </div>
      <p className="mt-5 max-w-lg text-base leading-7 text-red-50">{content.offer.line}</p>
    </article>
  );
}
