const kinds = ["gift", "snow", "bauble", "star", "tree", "bell"] as const;

export type HolidayKind = (typeof kinds)[number];

export function holidayKind(index: number): HolidayKind {
  return kinds[index % kinds.length];
}

function Icon({ kind }: { kind: HolidayKind }) {
  if (kind === "gift") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="4" y="11" width="16" height="9" rx="1.5" />
        <path d="M12 11v9M4 15h16" strokeLinecap="round" />
        <path d="M12 11c-1.8-3.4-5.5-3.6-6-1.2S10.2 11 12 11Zm0 0c1.8-3.4 5.5-3.6 6-1.2S13.8 11 12 11Z" />
      </svg>
    );
  }
  if (kind === "snow") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18M5.2 6.8l13.6 10.4M18.8 6.8 5.2 17.2" strokeLinecap="round" />
        <path d="M12 7.2 10.4 5.6M12 7.2l1.6-1.6M12 16.8 10.4 18.4M12 16.8l1.6 1.6" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "bauble") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v2.2" strokeLinecap="round" />
        <rect x="9.2" y="5" width="5.6" height="2.4" rx="0.8" />
        <circle cx="12" cy="14.2" r="6.2" />
        <path d="M9.2 12.4c1.2-1.4 2.6-1.6 4.2-.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "star") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="m12 3.2 2.1 5.2 5.6.5-4.3 3.6 1.3 5.4L12 15.2 7.3 17.9l1.3-5.4L4.3 8.9l5.6-.5L12 3.2Z" />
      </svg>
    );
  }
  if (kind === "tree") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
        <path d="M12 3.2 18 11h-2.4L19 16H5l3.4-5H6L12 3.2Z" />
        <rect x="10.4" y="16" width="3.2" height="4.2" rx="0.4" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M10 4.2c0-1 1.6-1.6 2-1.6s2 .6 2 1.6" strokeLinecap="round" />
      <path d="M8.2 9.2c0-1.6 1.7-2.8 3.8-2.8s3.8 1.2 3.8 2.8v.4c1.8.5 3 1.8 3 3.4 0 2.4-2.6 4.2-6.8 4.2s-6.8-1.8-6.8-4.2c0-1.6 1.2-2.9 3-3.4v-.4Z" />
      <path d="M12 17.2v2.4" strokeLinecap="round" />
    </svg>
  );
}

export function HolidayMark({ kind, delay = 0 }: { kind: HolidayKind; delay?: number }) {
  return (
    <span className={`holiday-mark holiday-${kind}`} style={{ animationDelay: `${delay}s` }} aria-hidden>
      <Icon kind={kind} />
    </span>
  );
}
