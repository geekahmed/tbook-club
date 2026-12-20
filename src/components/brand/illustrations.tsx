import { assetPath, siteConfig } from "@/config/site";

/**
 * Original hand-drawn style scenes, kept as inline SVG so they are sharp on
 * every screen, weigh almost nothing, and can be swapped for real photographs
 * later (see `siteConfig.photos`).
 */

const ink = "#1d2420";

export function HeroScene({ alt, note }: { alt: string; note: string }) {
  return (
    <svg
      viewBox="0 0 560 520"
      role="img"
      aria-label={alt}
      className="h-auto w-full"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{alt}</title>
      {/* soft hill-shaped backdrop */}
      <path d="M30 330c10-130 120-250 260-250 150 0 250 110 240 250 0 90-90 150-250 150S20 430 30 330z" fill="#e8d9b5" />
      <path d="M62 340c8-100 100-200 228-200" stroke="#d3c08f" strokeWidth="3" strokeDasharray="2 10" />

      {/* speech bubbles */}
      <g>
        <path d="M120 62c0-16 12-28 28-28h104c16 0 28 12 28 28v36c0 16-12 28-28 28h-60l-26 24 4-24h-22c-16 0-28-12-28-28z" fill="#fbf6ea" stroke={ink} strokeWidth="2.6" />
        <path d="M144 62h92M144 80h60" stroke={ink} strokeWidth="2.6" opacity=".55" />
      </g>
      <g>
        <path d="M356 108c0-14 10-24 24-24h88c14 0 24 10 24 24v28c0 14-10 24-24 24h-18l6 22-30-22h-46c-14 0-24-10-24-24z" fill="#d9823f" stroke={ink} strokeWidth="2.6" />
        <path d="M382 118c9-8 18 8 27 0M382 134h58" stroke={ink} strokeWidth="2.6" />
      </g>

      {/* table */}
      <path d="M26 400h508" stroke={ink} strokeWidth="3" />
      <path d="M60 400v82M500 400v82" stroke={ink} strokeWidth="3" />
      <path d="M26 400h508v14H26z" fill="#7a5233" stroke={ink} strokeWidth="2.6" />

      {/* stack of books */}
      <g>
        <rect x="76" y="352" width="190" height="48" rx="3" fill="#1f3a2e" stroke={ink} strokeWidth="2.6" />
        <path d="M92 352v48M250 352v48" stroke="#d9823f" strokeWidth="3" />
        <path d="M118 372h104" stroke="#f6efe0" strokeWidth="3" opacity=".7" />
        <rect x="92" y="306" width="164" height="46" rx="3" fill="#b8512a" stroke={ink} strokeWidth="2.6" />
        <path d="M108 306v46M240 306v46" stroke="#f6efe0" strokeWidth="2.6" opacity=".8" />
        <rect x="104" y="264" width="146" height="42" rx="3" fill="#e8d9b5" stroke={ink} strokeWidth="2.6" />
        <path d="M120 264v42M234 264v42" stroke="#1f3a2e" strokeWidth="3" />
        <path d="M146 285h56" stroke="#1f3a2e" strokeWidth="3" opacity=".7" />
        {/* ribbon hanging out */}
        <path d="M226 306v34l6-6 6 6v-34" fill="#d9823f" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* plant on top of the stack */}
      <g transform="translate(168 226)">
        <path d="M0 38c-4-14-2-26 4-36M0 38c-12-6-22-14-26-26M0 38c12-6 22-12 28-24" stroke="#2c5240" strokeWidth="3" />
        <path d="M4 2c8 4 12 12 10 22-9-3-13-12-10-22zM-26 12c9-1 17 3 20 12-9 2-17-2-20-12zM28 14c-9-1-17 3-20 12 9 2 17-2 20-12z" fill="#8aa38a" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* coffee cup */}
      <g>
        <path d="M312 330h86l-8 70h-70z" fill="#fbf6ea" stroke={ink} strokeWidth="2.6" />
        <path d="M398 344c24-4 32 8 28 22s-18 22-34 20" stroke={ink} strokeWidth="2.6" />
        <path d="M320 346h70" stroke="#b8512a" strokeWidth="6" opacity=".9" />
        <ellipse cx="355" cy="330" rx="43" ry="7" fill="#7a5233" stroke={ink} strokeWidth="2.6" />
        <path d="M330 306c-8-10 8-16 0-28M356 308c-8-10 8-16 0-30M382 306c-8-10 8-16 0-28" stroke={ink} strokeWidth="2.4" opacity=".55" />
        {/* saucer */}
        <ellipse cx="355" cy="402" rx="62" ry="7" fill="#e8d9b5" stroke={ink} strokeWidth="2.6" />
      </g>

      {/* open notebook with scribbles */}
      <g transform="rotate(-5 448 380)">
        <path d="M410 352c20-8 42-8 62 0 20-8 42-8 62 0v50c-20-8-42-8-62 0-20-8-42-8-62 0z" fill="#fbf6ea" stroke={ink} strokeWidth="2.6" />
        <path d="M472 352v50" stroke={ink} strokeWidth="2.6" />
        <path d="M424 366c10-3 22-3 34 0M424 378c10-3 22-3 34 0M486 366c10-3 22-3 34 0" stroke={ink} strokeWidth="2.2" opacity=".6" />
        <path d="M488 380c8-8 14 6 22-2s8-4 16 0" stroke="#b8512a" strokeWidth="2.4" />
      </g>
      {/* pencil */}
      <g transform="rotate(-18 520 388)">
        <path d="M470 386h74l12 6-12 6h-74z" fill="#e8a33d" stroke={ink} strokeWidth="2.2" />
        <path d="M544 386l12 6-12 6" fill="#f6efe0" stroke={ink} strokeWidth="2.2" />
      </g>

      {/* sticky note */}
      <g transform="rotate(6 296 232)">
        <path d="M228 186h136v88h-128l-8-8z" fill="#e8a33d" stroke={ink} strokeWidth="2.4" />
        <text x="296" y="224" textAnchor="middle" fontFamily="var(--font-caveat), cursive" fontSize="19" fill={ink}>
          {note.split(": ")[0]}:
        </text>
        <text x="296" y="250" textAnchor="middle" fontFamily="var(--font-caveat), cursive" fontSize="19" fill={ink}>
          {note.split(": ")[1] ?? ""}
        </text>
      </g>
    </svg>
  );
}

export function StoryScene({ alt }: { alt: string }) {
  const person = (cx: number, skin: string, shirt: string, hair: string, arm: "left" | "right") => (
    <g key={cx}>
      <circle cx={cx} cy={118} r={26} fill={skin} stroke={ink} strokeWidth="2.6" />
      <path d={`M${cx - 27} 112c2-24 16-34 28-34s26 10 28 34c-10-14-30-16-56 0z`} fill={hair} stroke={ink} strokeWidth="2.6" />
      <path d={`M${cx - 38} 232c0-48 12-84 38-84s38 36 38 84z`} fill={shirt} stroke={ink} strokeWidth="2.6" />
      <path d={arm === "left" ? `M${cx - 30} 176l-26 30` : `M${cx + 30} 176l26 30`} stroke={ink} strokeWidth="2.6" />
      <path d={`M${cx - 8} 128q8 6 16 0`} stroke={ink} strokeWidth="2.2" />
      <circle cx={cx - 9} cy={116} r={1.8} fill={ink} />
      <circle cx={cx + 9} cy={116} r={1.8} fill={ink} />
    </g>
  );

  return (
    <svg viewBox="0 0 520 360" role="img" aria-label={alt} className="h-auto w-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <title>{alt}</title>
      <path d="M20 190c0-90 100-160 240-160s240 70 240 160c0 80-100 150-240 150S20 270 20 190z" fill="#eadfc6" />
      {person(110, "#c68b62", "#1f3a2e", "#1d2420", "right")}
      {person(228, "#e6b894", "#b8512a", "#7a5233", "left")}
      {person(352, "#8a5a3c", "#e8a33d", "#1d2420", "right")}
      {person(450, "#f0c9a6", "#2d4a6b", "#b8512a", "left")}
      {/* round table */}
      <ellipse cx="280" cy="268" rx="210" ry="30" fill="#7a5233" stroke={ink} strokeWidth="2.6" />
      <path d="M280 296v50M220 340h120" stroke={ink} strokeWidth="2.8" />
      {/* things on the table */}
      <g>
        <rect x="150" y="238" width="62" height="14" rx="2" fill="#1f3a2e" stroke={ink} strokeWidth="2.4" />
        <rect x="156" y="224" width="52" height="14" rx="2" fill="#e8d9b5" stroke={ink} strokeWidth="2.4" />
        <path d="M262 240h34l-3 24h-28z" fill="#fbf6ea" stroke={ink} strokeWidth="2.4" />
        <path d="M296 246c10-1 12 8 8 13" stroke={ink} strokeWidth="2.2" />
        <path d="M340 252l48-14 8 20-48 12z" fill="#fbf6ea" stroke={ink} strokeWidth="2.4" />
        <path d="M352 256l30-8" stroke={ink} strokeWidth="2" opacity=".5" />
      </g>
      {/* small speech marks */}
      <path d="M170 60c0-9 7-16 16-16h46c9 0 16 7 16 16v14c0 9-7 16-16 16h-24l-14 12 2-12h-10c-9 0-16-7-16-16z" fill="#fbf6ea" stroke={ink} strokeWidth="2.4" />
      <path d="M186 62h40" stroke={ink} strokeWidth="2.4" opacity=".55" />
      <path d="M382 46c0-8 6-14 14-14h36c8 0 14 6 14 14v12c0 8-6 14-14 14h-6l4 12-18-12h-16c-8 0-14-6-14-14z" fill="#d9823f" stroke={ink} strokeWidth="2.4" />
      <path d="M398 52h30" stroke={ink} strokeWidth="2.4" />
    </svg>
  );
}

/** Real photograph if one is configured, otherwise the illustration. */
export function HeroVisual({ alt, note }: { alt: string; note: string }) {
  const photo = siteConfig.photos.hero;
  if (photo) {
    // eslint-disable-next-line @next/next/no-img-element -- replaced by next/image once a real file exists
    return <img src={assetPath(photo.src)} alt={photo.alt} width={photo.width} height={photo.height} className="h-auto w-full" />;
  }
  return <HeroScene alt={alt} note={note} />;
}
