import { LegalPage } from "@/components/sections/legal-page";
import { getMessages } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return <LegalPage doc={t.legal.privacy} banner={t.legal.draftBanner} updated={t.legal.updated} backLabel={t.legal.back} locale={locale} />;
}

export function TermsPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);
  return <LegalPage doc={t.legal.terms} banner={t.legal.draftBanner} updated={t.legal.updated} backLabel={t.legal.back} locale={locale} />;
}

export const legalTitle = (locale: Locale, kind: "privacy" | "terms") => getMessages(locale).legal[kind].title;
