import { Container, ButtonLink } from "@/components/ui/ui";
import { HeroVisual } from "@/components/brand/illustrations";
import { Squiggle, CurvedArrow } from "@/components/brand/doodles";
import type { Messages } from "@/content/en";

export function Hero({ copy }: { copy: Messages["hero"] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <Container className="grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-6 lg:pb-24 lg:pt-16">
        <div className="relative z-10">
          <p className="font-hand text-2xl text-terracotta sm:text-[1.7rem]">{copy.kicker}</p>
          <h1 id="hero-title" className="mt-3 font-serif text-[2.6rem] font-semibold leading-[1.04] tracking-tight text-forest sm:text-6xl lg:text-[3.9rem]">
            {copy.headline.before} <span className="marker italic">{copy.headline.em}</span> {copy.headline.mid} {copy.headline.emEnd}
          </h1>
          <Squiggle className="mt-5 h-3 w-40 text-terracotta" />
          <p className="mt-6 max-w-xl text-[1.15rem] text-ink/85">{copy.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <ButtonLink href="#join">{copy.primary}</ButtonLink>
            <ButtonLink href="#activities" tone="secondary">
              {copy.secondary}
            </ButtonLink>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-muted">
            {copy.facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                {fact}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
          <CurvedArrow className="absolute -start-2 top-[42%] hidden h-16 w-16 -rotate-12 text-forest/50 xl:block" />
          <HeroVisual alt={copy.sceneAlt} note={copy.note} />
        </div>
      </Container>
    </section>
  );
}
