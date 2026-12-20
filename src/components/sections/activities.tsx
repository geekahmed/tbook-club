import { Container, SectionHeading } from "@/components/ui/ui";
import { Dice } from "@/components/brand/doodles";
import type { Messages } from "@/content/en";

type Items = Messages["activities"]["items"];

/**
 * Six activities, deliberately laid out in different ways so the section
 * reads like a magazine spread rather than a grid of identical cards.
 */
export function Activities({ copy }: { copy: Messages["activities"] }) {
  const { items } = copy;
  return (
    <section id="activities" aria-labelledby="activities-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="activities-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />

        {/* Row 1: one big feature + a tall side note */}
        <div className="mt-14 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <FeatureBlock number="01" item={items.discussions} />
          <article className="relative rounded-sm border-2 border-forest bg-forest p-7 text-cream sm:p-8">
            <p className="font-hand text-2xl text-mustard">02</p>
            <h3 className="mt-1 font-serif text-2xl font-semibold">{items.experts.title}</h3>
            <p className="mt-3 text-cream/90">{items.experts.body}</p>
          </article>
        </div>

        {/* Row 2: a ruled list, magazine-style */}
        <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-[0.9fr_1.1fr]">
          <article className="relative">
            <p className="font-hand text-2xl text-terracotta">03</p>
            <h3 className="font-serif text-2xl font-semibold text-forest">{items.conversations.title}</h3>
            <p className="mt-3 text-ink/85">{items.conversations.body}</p>
          </article>
          <article className="relative rounded-sm bg-paper p-7 sm:p-8 paper-shadow md:-rotate-[0.6deg]">
            <Dice className="absolute -top-8 end-6 h-16 w-20 text-ink" />
            <p className="font-hand text-2xl text-terracotta">04</p>
            <h3 className="font-serif text-2xl font-semibold text-forest">{items.games.title}</h3>
            <p className="mt-3 text-ink/85">{items.games.body}</p>
          </article>
        </div>

        {/* Row 3: two wide, quiet items separated by a rule */}
        <div className="mt-14 grid border-y-2 border-forest/20 md:grid-cols-2 md:divide-x-2 md:divide-forest/20 rtl:md:divide-x-reverse">
          <WideItem number="05" label={copy.whatsappLabel} item={items.community} />
          <WideItem number="06" label={copy.specialLabel} item={items.gatherings} />
        </div>
      </Container>
    </section>
  );
}

function FeatureBlock({ number, item }: { number: string; item: Items[keyof Items] }) {
  return (
    <article className="relative rounded-sm border-2 border-forest bg-paper p-7 sm:p-10">
      <p className="font-hand text-2xl text-terracotta">{number}</p>
      <h3 className="mt-1 font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl">{item.title}</h3>
      <p className="mt-4 max-w-xl text-[1.1rem] text-ink/90">{item.body}</p>
    </article>
  );
}

function WideItem({ number, label, item }: { number: string; label: string; item: Items[keyof Items] }) {
  return (
    <article className="px-0 py-8 md:px-8 md:first:ps-0 md:last:pe-0">
      <p className="font-hand text-2xl text-terracotta">
        {number} <span className="ms-2 text-lg text-muted">{label}</span>
      </p>
      <h3 className="mt-1 font-serif text-2xl font-semibold text-forest">{item.title}</h3>
      <p className="mt-3 text-ink/85">{item.body}</p>
    </article>
  );
}
