import type { Metadata } from "next";
import { RootShell, sharedViewport } from "@/components/layout/root-shell";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = layoutMetadata("ar");
export const viewport = sharedViewport;

/** Arabic is the default language, so it lives at the root of the site. */
export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="ar">{children}</RootShell>;
}
