"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";

export function PinnedRobot() {
  const anchor = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useLayoutEffect(() => {
    setMounted(true);
  }, []);

  useLayoutEffect(() => {
    if (!mounted) return;
    const frame = frameRef.current;
    const node = anchor.current;
    if (!frame || !node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frameId = 0;

    const paint = () => {
      const rest = node.getBoundingClientRect().top + window.scrollY;
      const result = document.getElementById("result");
      const end = result ? result.getBoundingClientRect().top + window.scrollY : window.innerHeight * 1.6;
      const progress = end <= 0 ? 1 : Math.min(1, Math.max(0, window.scrollY / end));
      const drop = reduced ? 0 : progress * window.innerHeight * 0.85;
      frame.style.top = `${rest}px`;
      frame.style.transform = `translateX(-50%) translateY(${drop}px)`;
      frame.style.opacity = String(1 - progress);
      frame.style.visibility = progress >= 0.98 ? "hidden" : "visible";
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mounted]);

  const frame = (
    <div
      ref={frameRef}
      className={
        mounted
          ? "pointer-events-none fixed left-1/2 z-0 w-max max-w-none lg:hidden"
          : "pointer-events-none absolute left-1/2 top-0 z-0 w-max max-w-none -translate-x-1/2 lg:hidden"
      }
    >
      <Image
        src="/images/hero-robot.png"
        alt=""
        width={900}
        height={1200}
        priority
        className="h-[33rem] w-auto max-w-none object-contain object-top drop-shadow-[0_24px_30px_rgba(0,0,0,0.45)]"
      />
    </div>
  );

  const root = mounted ? document.getElementById("top") : null;

  return (
    <div ref={anchor} className="absolute inset-x-0 top-0 h-0">
      {root ? createPortal(frame, root) : frame}
    </div>
  );
}
