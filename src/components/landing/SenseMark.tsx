function Glyph({ name }: { name: string }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "calendar") {
    return (
      <g {...stroke}>
        <rect x="16" y="15" width="16" height="14" rx="2" />
        <path d="M20 13v4M28 13v4M16 20h16" />
      </g>
    );
  }
  if (name === "people" || name === "team") {
    return (
      <g {...stroke}>
        <circle cx="20" cy="18" r="2.4" />
        <circle cx="28" cy="18" r="2.4" />
        <path d="M15 28c.6-2.6 2.4-4 5-4s4.4 1.4 5 4M23 28c.6-2.6 2.4-4 5-4s4.4 1.4 5 4" />
      </g>
    );
  }
  if (name === "briefcase") {
    return (
      <g {...stroke}>
        <rect x="14" y="19" width="20" height="12" rx="2" />
        <path d="M20 19v-2.5A2.5 2.5 0 0 1 22.5 14h3A2.5 2.5 0 0 1 28 16.5V19M14 24h20" />
      </g>
    );
  }
  if (name === "laptop") {
    return (
      <g {...stroke}>
        <rect x="16" y="16" width="16" height="11" rx="1.5" />
        <path d="M13 29h22" />
      </g>
    );
  }
  if (name === "papers") {
    return (
      <g {...stroke}>
        <path d="M18 14h10l4 4v14a2 2 0 0 1-2 2H18a2 2 0 0 1-2-2V16a2 2 0 0 1 2-2Z" />
        <path d="M28 14v4h4M20 24h8M20 28h6" />
      </g>
    );
  }
  if (name === "puzzle") {
    return (
      <g {...stroke}>
        <path d="M18 16h4a2 2 0 1 0 0-4h-2a4 4 0 0 0-4 4v2a2 2 0 1 0-4 0v4h4v2a2 2 0 1 0 4 0v-2h4a4 4 0 0 0 4-4v-2h-2a2 2 0 1 1 0-4h-2" />
      </g>
    );
  }
  if (name === "chat") {
    return (
      <g {...stroke}>
        <path d="M16 16h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-6l-4 3v-3h-4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2Z" />
      </g>
    );
  }
  if (name === "flag") {
    return (
      <g {...stroke}>
        <path d="M18 33V15M18 16h12l-2 4 2 4H18" />
      </g>
    );
  }
  if (name === "bot") {
    return (
      <g {...stroke}>
        <rect x="16" y="18" width="16" height="12" rx="3" />
        <path d="M24 18v-3M21 23h.1M27 23h.1M21 27h6" />
      </g>
    );
  }
  if (name === "list") {
    return (
      <g {...stroke}>
        <path d="M18 18h12M18 24h12M18 30h8" />
        <circle cx="15" cy="18" r="1" fill="#fff" />
        <circle cx="15" cy="24" r="1" fill="#fff" />
        <circle cx="15" cy="30" r="1" fill="#fff" />
      </g>
    );
  }
  if (name === "link") {
    return (
      <g {...stroke}>
        <path d="M20 28 16.5 24.5a4 4 0 0 1 5.6-5.6L24 21M28 20l3.5 3.5a4 4 0 0 1-5.6 5.6L24 27" />
      </g>
    );
  }
  if (name === "clipboard") {
    return (
      <g {...stroke}>
        <rect x="17" y="16" width="14" height="16" rx="2" />
        <path d="M21 16v-1.5A1.5 1.5 0 0 1 22.5 13h3A1.5 1.5 0 0 1 27 14.5V16M21 23h6M21 27h4" />
      </g>
    );
  }
  if (name === "map") {
    return (
      <g {...stroke}>
        <path d="m16 18 6-3 6 3 4-2v14l-4 2-6-3-6 3-4-2V16l4 2Z" />
        <path d="M22 15v14M28 18v14" />
      </g>
    );
  }
  if (name === "medal") {
    return (
      <g {...stroke}>
        <circle cx="24" cy="26" r="6" />
        <path d="M20 16h8l-2 6h-4l-2-6Z" />
      </g>
    );
  }
  if (name === "spark") {
    return (
      <g {...stroke}>
        <path d="M24 14v20M16 24h16M18.5 18.5l11 11M29.5 18.5l-11 11" />
      </g>
    );
  }
  if (name === "layers") {
    return (
      <g {...stroke}>
        <path d="m24 15 10 5-10 5L14 20l10-5Z" />
        <path d="m14 24 10 5 10-5M14 28l10 5 10-5" />
      </g>
    );
  }
  return (
    <g {...stroke}>
      <circle cx="24" cy="24" r="7" />
      <path d="M17 24h14M24 17c2 2 3 4.2 3 7s-1 5-3 7M24 17c-2 2-3 4.2-3 7s1 5 3 7" />
    </g>
  );
}

export function SenseMark({ name }: { name: string }) {
  return (
    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 text-cyan-200" aria-hidden>
      <svg viewBox="0 0 48 48" className="h-5 w-5">
        <Glyph name={name} />
      </svg>
    </span>
  );
}
