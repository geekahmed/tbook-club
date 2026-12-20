/**
 * The bookshelf. Titles and authors are factual and stay here; the short
 * introduction and discussion theme live in `src/content/en.ts` keyed by `id`.
 *
 * Statuses below are starting points. Update them as the reading schedule is
 * confirmed. Covers are original typographic placeholders; to use an official
 * cover, add `cover: { src, alt }` once you have permission to show it.
 */

export const bookStatuses = ["currently-reading", "coming-next", "previously-discussed", "community-suggestion"] as const;
export type BookStatus = (typeof bookStatuses)[number];

export type CoverMotif = "stripes" | "circles" | "grid" | "waves" | "steps" | "orbit";

export interface Book {
  id: string;
  title: string;
  authors: string[];
  status: BookStatus;
  /** Colours for the typographic cover. */
  cover: { background: string; foreground: string; accent: string; motif: CoverMotif };
}

export const books: readonly Book[] = [
  {
    id: "pragmatic-programmer",
    title: "The Pragmatic Programmer",
    authors: ["David Thomas", "Andrew Hunt"],
    status: "coming-next",
    cover: { background: "#1f3a2e", foreground: "#f7f0e1", accent: "#d9823f", motif: "stripes" },
  },
  {
    id: "ddia",
    title: "Designing Data-Intensive Applications",
    authors: ["Martin Kleppmann"],
    status: "coming-next",
    cover: { background: "#c4572f", foreground: "#fbf4e4", accent: "#1f3a2e", motif: "waves" },
  },
  {
    id: "software-architecture",
    title: "Fundamentals of Software Architecture",
    authors: ["Mark Richards", "Neal Ford"],
    status: "coming-next",
    cover: { background: "#e8d9b5", foreground: "#1d2420", accent: "#c4572f", motif: "grid" },
  },
  {
    id: "phoenix-project",
    title: "The Phoenix Project",
    authors: ["Gene Kim", "Kevin Behr", "George Spafford"],
    status: "coming-next",
    cover: { background: "#2d4a6b", foreground: "#f7f0e1", accent: "#e8a33d", motif: "orbit" },
  },
  {
    id: "ai-engineering",
    title: "AI Engineering",
    authors: ["Chip Huyen"],
    status: "coming-next",
    cover: { background: "#8aa38a", foreground: "#14231b", accent: "#f7f0e1", motif: "circles" },
  },
  {
    id: "thinking-in-systems",
    title: "Thinking in Systems",
    authors: ["Donella H. Meadows"],
    status: "coming-next",
    cover: { background: "#d9823f", foreground: "#1d2420", accent: "#f7f0e1", motif: "steps" },
  },
];
