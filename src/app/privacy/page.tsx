import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/legal-page";
import { getMessages } from "@/i18n";

const t = getMessages();

export const metadata: Metadata = { title: t.legal.privacy.title, alternates: { canonical: "/privacy/" } };

export default function PrivacyPage() {
  return <LegalPage doc={t.legal.privacy} banner={t.legal.draftBanner} updated={t.legal.updated} />;
}
