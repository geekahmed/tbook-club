import type { Metadata } from "next";
import { RootShell } from "@/components/layout/root-shell";
import { Container, ButtonLink } from "@/components/ui/ui";
import { getMessages } from "@/i18n";
import "./globals.css";

export const metadata: Metadata = { title: getMessages("ar").notFound.title, robots: { index: false } };

/**
 * One 404 page for the whole site (GitHub Pages serves it as 404.html).
 * It is in Arabic, the default language, and links back to the home page.
 */
export default function GlobalNotFound() {
  const t = getMessages("ar");
  return (
    <RootShell locale="ar">
      <Container className="py-24 text-center">
        <h1 className="font-serif text-4xl font-semibold text-forest sm:text-5xl">{t.notFound.title}</h1>
        <p className="mt-4 text-lg text-muted">{t.notFound.body}</p>
        <ButtonLink href="/" className="mt-8">
          {t.common.backToHome}
        </ButtonLink>
      </Container>
    </RootShell>
  );
}
