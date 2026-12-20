import { Container, SectionHeading } from "@/components/ui/ui";
import type { Messages } from "@/content/en";

/** Uses native <details>, which is keyboard and screen-reader friendly with no JavaScript. */
export function Faq({ copy }: { copy: Messages["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <SectionHeading id="faq-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />
        <div className="divide-y-2 divide-forest/15 border-y-2 border-forest/15">
          {copy.items.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-serif text-xl font-semibold text-forest [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <svg viewBox="0 0 20 20" className="mt-1.5 h-5 w-5 shrink-0 text-terracotta transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M10 3v14M3 10h14" />
                </svg>
              </summary>
              <div className="pb-5 pe-8 text-ink/90">
                <p>{item.a}</p>
                {item.tbc && <p className="mt-2 inline-block bg-mustard/50 px-2 py-0.5 text-sm font-semibold">{copy.tbc}</p>}
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
