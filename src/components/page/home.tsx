import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { Activities } from "@/components/sections/activities";
import { Meeting } from "@/components/sections/meeting";
import { Bookshelf } from "@/components/sections/bookshelf";
import { Events } from "@/components/sections/events";
import { Membership } from "@/components/sections/membership";
import { Join } from "@/components/sections/join";
import { Partnerships } from "@/components/sections/partnerships";
import { Team } from "@/components/sections/team";
import { Faq } from "@/components/sections/faq";
import { Contact } from "@/components/sections/contact";
import { siteConfig } from "@/config/site";
import { getMessages } from "@/i18n";
import type { Locale } from "@/i18n/config";

export function HomePage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  // Structured data helps search engines understand the club. Only real, public facts go here.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: [siteConfig.fullName, siteConfig.fullNameAr],
    url: siteConfig.url,
    description: t.meta.description,
    areaServed: siteConfig.country,
    knowsLanguage: ["ar", "en"],
    sameAs: Object.values(siteConfig.social).filter(Boolean),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero copy={t.hero} />
      <Story copy={t.story} />
      <Activities copy={t.activities} />
      <Meeting copy={t.meeting} common={t.common} locale={locale} />
      <Bookshelf copy={t.bookshelf} forms={t.forms} />
      <Events copy={t.events} forms={t.forms} locale={locale} />
      <Membership copy={t.membership} locale={locale} />
      <Join copy={t.join} forms={t.forms} membership={t.membership} contact={t.contact} locale={locale} />
      <Partnerships copy={t.partnerships} forms={t.forms} />
      <Team copy={t.team} locale={locale} />
      <Faq copy={t.faq} />
      <Contact copy={t.contact} forms={t.forms} common={t.common} />
    </>
  );
}
