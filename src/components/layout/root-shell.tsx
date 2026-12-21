import type { Viewport } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { fontVariables } from "@/app/fonts";
import { getDirection, getMessages } from "@/i18n";
import type { Locale } from "@/i18n/config";

export const sharedViewport: Viewport = {
  themeColor: "#1f3a2e",
  width: "device-width",
  initialScale: 1,
};

/** The page frame shared by both languages: <html lang dir>, header, main, footer. */
export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = getMessages(locale);
  return (
    <html lang={locale} dir={getDirection(locale)} className={fontVariables}>
      <body>
        <Header copy={t.nav} locale={locale} />
        <main id="main" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer copy={t.footer} nav={t.nav} common={t.common} locale={locale} />
      </body>
    </html>
  );
}
