import { siteConfig } from "@/config/site";

interface LogoMarkProps {
  /** "color" uses the brand colours. "mono" draws everything in the current text colour. */
  variant?: "color" | "mono";
  className?: string;
  title?: string;
}

/**
 * The mark: an open book with a ribbon bookmark that doubles as a "T".
 * Drawn with plain strokes so it still works when printed in one colour,
 * stitched on a bag, or cut into a rubber stamp.
 */
export function LogoMark({ variant = "color", className, title }: LogoMarkProps) {
  const accent = variant === "color" ? "var(--color-terracotta)" : "currentColor";
  const pages = variant === "color" ? "var(--color-paper)" : "none";
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* open book */}
      <path d="M4 17c6-2.6 13-2.4 20 1.6v22c-7-4-14-4.3-20-1.8z" fill={pages} stroke="currentColor" strokeWidth="2.6" />
      <path d="M44 17c-6-2.6-13-2.4-20 1.6v22c7-4 14-4.3 20-1.8z" fill={pages} stroke="currentColor" strokeWidth="2.6" />
      {/* ribbon bookmark shaped like a T */}
      <path d="M13 6.5h22" stroke={accent} strokeWidth="4.2" />
      <path d="M24 7v22.5l-3.2 3.6 3.2-1.2 3.2 1.2-3.2-3.6" stroke={accent} strokeWidth="4.2" />
    </svg>
  );
}

interface LogoProps {
  variant?: "color" | "mono";
  className?: string;
  /** Hide the words and show only the mark. */
  markOnly?: boolean;
}

export function Logo({ variant = "color", className = "", markOnly = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark variant={variant} className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
      {!markOnly && (
        <span className="whitespace-nowrap font-serif text-[1.25rem] font-semibold leading-none tracking-tight sm:text-[1.35rem]">{siteConfig.name}</span>
      )}
    </span>
  );
}
