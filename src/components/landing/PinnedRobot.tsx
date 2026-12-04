"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

export function PinnedRobot() {
  const anchor = useRef<HTMLDivElement>(null);
  const [top, setTop] = useState<number | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const node = anchor.current;
      if (!node) return;
      setTop(node.getBoundingClientRect().top + window.scrollY);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const image = (
    <Image
      src="/images/hero-robot.png"
      alt=""
      width={900}
      height={1200}
      priority
      style={top != null ? { top } : undefined}
      className={
        top != null
          ? "pointer-events-none fixed left-1/2 z-0 h-[33rem] w-auto max-w-none -translate-x-1/2 object-contain object-top drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)] lg:hidden"
          : "pointer-events-none absolute left-1/2 top-0 z-0 h-[33rem] w-auto max-w-none -translate-x-1/2 object-contain object-top drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)] lg:hidden"
      }
    />
  );

  const root = top != null ? document.getElementById("top") : null;

  return (
    <div ref={anchor} className="absolute inset-x-0 top-0 h-0">
      {root ? createPortal(image, root) : image}
    </div>
  );
}
