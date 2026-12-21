import { Container, SectionHeading } from "@/components/ui/ui";
import { JoinFlow } from "@/components/forms/join-flow";
import { siteConfig, whatsappLink } from "@/config/site";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export function Join({ copy, forms, membership, contact, locale }: { copy: Messages["join"]; forms: Messages["forms"]; membership: Messages["membership"]; contact: Messages["contact"]; locale: Locale }) {
  return (
    <section id="join" aria-labelledby="join-title" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
        <SectionHeading id="join-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />
        <JoinFlow
          copy={copy}
          forms={forms}
          planCopy={membership.plans}
          pricingConfirmed={siteConfig.pricingConfirmed}
          paymentsEnabled={siteConfig.paymentsEnabled}
          saveTemplate={membership.save}
          locale={locale}
          whatsappHref={whatsappLink()}
          emailAddress={siteConfig.contact.email}
          contactLabels={{ whatsapp: contact.channels.whatsapp, email: contact.channels.email }}
        />
      </Container>
    </section>
  );
}
