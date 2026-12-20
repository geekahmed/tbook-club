import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { getMessages } from "@/i18n";

const t = getMessages();

export const metadata: Metadata = { title: t.legal.terms.title, alternates: { canonical: "/terms/" } };

export default function TermsPage() {
  return <LegalPage doc={t.legal.terms} banner={t.legal.draftBanner} updated={t.legal.updated} />;
}
