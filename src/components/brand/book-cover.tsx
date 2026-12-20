import type { Book } from "@/config/books";

/**
 * An original typographic book cover, used until official covers are
 * available. The pattern is our own and only meant as a placeholder.
 */

function Motif({ kind, accent }: { kind: Book["cover"]["motif"]; accent: string }) {
  const common = { stroke: accent, strokeWidth: 3, fill: "none", strokeLinecap: "round" as const };
  switch (kind) {
    case "stripes":
      return (
        <g {...common}>
          {Array.from({ length: 6 }, (_, i) => (
            <path key={i} d={`M-10 ${20 + i * 16}L110 ${-10 + i * 16}`} />
          ))}
        </g>
      );
    case "circles":
      return (
        <g {...common}>
          <circle cx="50" cy="55" r="12" />
          <circle cx="50" cy="55" r="26" />
          <circle cx="50" cy="55" r="40" />
        </g>
      );
    case "grid":
      return (
        <g {...common}>
          {[20, 45, 70].map((x) => (
            <path key={x} d={`M${x} 10V100`} />
          ))}
          {[30, 55, 80].map((y) => (
            <path key={y} d={`M5 ${y}H95`} />
          ))}
        </g>
      );
    case "waves":
      return (
        <g {...common}>
          {[26, 44, 62, 80].map((y) => (
            <path key={y} d={`M0 ${y}c12-10 20 10 32 0s20-10 32 0 20 10 36 0`} />
          ))}
        </g>
      );
    case "steps":
      return <path {...common} d="M5 95h24v-22h24v-22h24v-22h18" />;
    case "orbit":
      return (
        <g {...common}>
          <ellipse cx="50" cy="55" rx="42" ry="16" transform="rotate(-20 50 55)" />
          <circle cx="50" cy="55" r="9" fill={accent} />
        </g>
      );
  }
}

export function BookCover({ book, className = "" }: { book: Book; className?: string }) {
  const { background, foreground, accent, motif } = book.cover;
  return (
    <div
      className={`relative flex aspect-[2/3] flex-col overflow-hidden rounded-[3px] ${className}`}
      style={{ background, color: foreground, boxShadow: "inset 6px 0 0 rgba(0,0,0,.18), 0 1px 0 rgba(29,36,32,.2), 0 14px 18px -14px rgba(29,36,32,.55)" }}
    >
      <svg viewBox="0 0 100 110" className="min-h-0 w-full flex-1 opacity-80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <Motif kind={motif} accent={accent} />
      </svg>
      <div className="p-3 ps-5">
        <p className="font-serif text-[0.95rem] font-semibold leading-[1.15] sm:text-[1.05rem]">{book.title}</p>
        <p className="mt-1.5 text-[0.62rem] uppercase tracking-[0.14em] opacity-80">{book.authors.join(" · ")}</p>
      </div>
    </div>
  );
}
