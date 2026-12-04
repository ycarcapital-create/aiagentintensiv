"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { content } from "@/content";
import { track } from "@/lib/analytics";

export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const register = document.getElementById("register");
    if (!hero) return;
    let heroVisible = true;
    let registerVisible = false;
    const sync = () => setVisible(!heroVisible && !registerVisible);
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroVisible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    );
    heroObserver.observe(hero);
    const registerObserver = register
      ? new IntersectionObserver(
          ([entry]) => {
            registerVisible = entry.isIntersecting;
            sync();
          },
          { threshold: 0.08 },
        )
      : null;
    if (register && registerObserver) registerObserver.observe(register);
    return () => {
      heroObserver.disconnect();
      registerObserver?.disconnect();
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-[#05070b] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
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
