import { content } from "@/content";

export function PriceOffer({ className = "" }: { className?: string }) {
  return (
    <p className={`text-sm leading-6 text-slate-300 ${className}`}>
      <span className="mr-2 text-slate-500 line-through">{content.offer.fullPrice}</span>
      <span className="font-semibold text-cyan-200">{content.offer.price}</span>
      <span> {content.offer.line}</span>
    </p>
  );
}