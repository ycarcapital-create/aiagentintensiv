"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { track } from "@/lib/analytics";

export function CtaLink({
  href,
  className,
  children,
  label,
}: {
  href: string;
  className: string;
  children: ReactNode;
  label: string;
}) {
  return (
    <Link href={href} className={className} onClick={() => track("cta_click", { label })}>
      {children}
    </Link>
  );
}
