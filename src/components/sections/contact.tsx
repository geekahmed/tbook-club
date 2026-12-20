import { Container, SectionHeading } from "@/components/ui/ui";
import { ContactForm } from "@/components/forms/simple-forms";
import { SocialLinks } from "@/components/layout/social-links";
import { siteConfig, whatsappLink } from "@/config/site";
import type { Messages } from "@/content/en";

export function Contact({ copy, forms, common }: { copy: Messages["contact"]; forms: Messages["forms"]; common: Messages["common"] }) {
  const whatsapp = whatsappLink(copy.whatsappMessage.replace("{club}", siteConfig.name));
  const email = siteConfig.contact.email;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-paper py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading id="contact-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />
          <dl className="mt-8 space-y-4">
            <ChannelRow label={copy.channels.whatsapp}>
              {whatsapp ? (
                <a href={whatsapp} className="font-semibold text-forest underline underline-offset-4 hover:text-terracotta" rel="noopener noreferrer" target="_blank">
                  {copy.channels.whatsapp}
                </a>
              ) : (
                <Soon>{common.comingSoon}</Soon>
              )}
            </ChannelRow>
            <ChannelRow label={copy.channels.email}>
              {email ? (
                <a href={`mailto:${email}`} className="font-semibold text-forest underline underline-offset-4 hover:text-terracotta" dir="ltr">
                  {email}
                </a>
              ) : (
                <Soon>{common.comingSoon}</Soon>
              )}
            </ChannelRow>
          </dl>
          <SocialLinks
            className="mt-4 space-y-4"
            showMissing
            missingLabel={common.comingSoon}
            render={(_, label, href) => (
              <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4">
                <span className="text-sm font-bold uppercase tracking-wider text-muted">{label}</span>
                <a href={href} className="font-semibold text-forest underline underline-offset-4 hover:text-terracotta" rel="noopener noreferrer" target="_blank">
                  {label}
                </a>
              </div>
            )}
            renderMissing={(label, soon) => (
              <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4">
                <span className="text-sm font-bold uppercase tracking-wider text-muted">{label}</span>
                <Soon>{soon}</Soon>
              </div>
            )}
          />
        </div>

        <div className="rounded-sm border-2 border-forest bg-cream p-5 sm:p-8">
          <h3 className="mb-5 font-serif text-2xl font-semibold text-forest">{copy.formTitle}</h3>
          <ContactForm copy={copy} forms={forms} />
        </div>
      </Container>
    </section>
  );
}

function ChannelRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-baseline gap-4">
      <dt className="text-sm font-bold uppercase tracking-wider text-muted">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

function Soon({ children }: { children: React.ReactNode }) {
  return <span className="italic text-muted">{children}</span>;
}
