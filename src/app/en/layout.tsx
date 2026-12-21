import type { Metadata } from "next";
import { RootShell, sharedViewport } from "@/components/layout/root-shell";
import { layoutMetadata } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = layoutMetadata("en");
export const viewport = sharedViewport;

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
