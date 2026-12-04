import Image from "next/image";

export function FestiveShape({ src, className = "" }: { src: string; className?: string }) {
  return (
    <div className={`festive-follow pointer-events-none absolute select-none ${className}`}>
      <Image src={src} alt="" width={640} height={640} className="festive-drift h-auto w-full" />
    </div>
  );
}
