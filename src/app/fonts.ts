import { Amiri, Aref_Ruqaa, Caveat, Figtree, Fraunces, IBM_Plex_Sans_Arabic } from "next/font/google";

/**
 * Every family is listed in one stack in globals.css (Latin family first, then
 * the Arabic one), so a line that mixes both, like "T-Book Club" inside Arabic
 * text, picks the right glyphs by itself.
 */
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["opsz"] });
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree", display: "swap" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", display: "swap" });

const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-plex-arabic", display: "swap" });
const arefRuqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-aref", display: "swap" });

export const fontVariables = [fraunces, figtree, caveat, amiri, plexArabic, arefRuqaa].map((f) => f.variable).join(" ");
