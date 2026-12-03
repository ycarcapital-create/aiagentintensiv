"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { content } from "@/content";
import { track } from "@/lib/analytics";

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#05070b]/90 p-3 backdrop-blur-xl lg:hidden">
      <Link
        href="/#register"
        onClick={() => track("cta_click", { label: "sticky" })}
        className="flex items-center justify-center rounded-full bg-gradient-to-r from-cyan-300 via-teal-300 to-cyan-200 px-5 py-3 text-sm font-semibold text-slate-950"
      >
        {content.stickyCta}
      </Link>
    </div>
  );
}
