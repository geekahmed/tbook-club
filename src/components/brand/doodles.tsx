/** Small hand-drawn touches. Used sparingly so they stay special. */

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 12" className={className} fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path d="M2 7c8-6 14 5 22 0s14-5 22 0 14 5 22 0 14-5 22 0 14 4 18 0" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function CurvedArrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 90 70" className={className} fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8c26-6 62 2 66 34 1 8-1 14-4 19" stroke="currentColor" strokeWidth="2.6" />
      <path d="M58 52l10 11 12-10" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  );
}

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 100" className={className} fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M30 98C28 70 31 40 36 6" stroke="currentColor" strokeWidth="2.4" />
      <path d="M30 80c-12-2-20-10-22-20 11 0 20 7 22 20z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" />
      <path d="M31 62c11-2 19-10 21-20-11 0-19 7-21 20z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" />
      <path d="M33 42c-10-2-17-9-19-18 10 0 18 6 19 18z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" />
      <path d="M35 26c9-2 15-8 17-16-9 0-16 6-17 16z" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export function Dice({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 70" className={className} fill="none" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="14" width="40" height="40" rx="6" transform="rotate(-8 26 34)" fill="var(--color-paper)" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="17" cy="26" r="2.6" fill="currentColor" />
      <circle cx="26" cy="34" r="2.6" fill="currentColor" />
      <circle cx="35" cy="42" r="2.6" fill="currentColor" />
      <rect x="44" y="26" width="30" height="30" rx="5" transform="rotate(12 59 41)" fill="var(--color-mustard)" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="53" cy="35" r="2.3" fill="currentColor" />
      <circle cx="65" cy="47" r="2.3" fill="currentColor" />
    </svg>
  );
}
