import { Container, SectionHeading } from "@/components/ui/ui";
import { PartnershipForm } from "@/components/forms/simple-forms";
import type { Messages } from "@/content/en";

export function Partnerships({ copy, forms }: { copy: Messages["partnerships"]; forms: Messages["forms"] }) {
  return (
    <section id="partnerships" aria-labelledby="partners-title" className="bg-forest py-20 text-cream sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            id="partners-title"
            kicker={copy.kicker}
            kickerClassName="text-mustard"
            title={<span className="text-cream">{copy.title}</span>}
            intro={<span className="text-cream/85">{copy.body}</span>}
          />
          <h3 className="mt-10 font-hand text-2xl text-mustard">{copy.whoTitle}</h3>
          <ul className="mt-2 space-y-2 font-serif text-xl">
            {copy.who.map((w) => (
              <li key={w} className="border-b border-cream/20 pb-2">
                {w}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-cream/75">{copy.note}</p>
        </div>

        <div className="bg-paper p-5 text-ink sm:p-8">
          <h3 className="mb-5 font-serif text-2xl font-semibold text-forest">{copy.formTitle}</h3>
          <PartnershipForm copy={copy} forms={forms} />
        </div>
      </Container>
    </section>
  );
}
