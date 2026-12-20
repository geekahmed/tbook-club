import { Container, Kicker } from "@/components/ui/ui";
import { StoryScene } from "@/components/brand/illustrations";
import { Sprig } from "@/components/brand/doodles";
import type { Messages } from "@/content/en";

export function Story({ copy }: { copy: Messages["story"] }) {
  return (
    <section id="about" aria-labelledby="story-title" className="relative bg-paper py-20 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-16">
        <div className="order-2 lg:order-1">
          <Kicker className="mb-2">{copy.kicker}</Kicker>
          <h2 id="story-title" className="font-serif text-[2rem] font-semibold leading-[1.1] tracking-tight text-forest sm:text-[2.6rem]">
            {copy.title}
          </h2>
          <div className="mt-6 space-y-4 text-[1.1rem] leading-[1.75] text-ink/90">
            {copy.paragraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "first-letter:float-start first-letter:me-2 first-letter:font-serif first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.9] first-letter:text-terracotta" : ""}>
                {p}
              </p>
            ))}
          </div>
          <p className="mt-6 font-hand text-2xl text-forest">— {copy.signoff}</p>
        </div>

        <div className="order-1 lg:order-2">
          <div className="relative mx-auto max-w-lg">
            <StoryScene alt={copy.sceneAlt} />
            <Sprig className="absolute -bottom-6 -end-2 hidden h-28 w-14 text-forest-soft sm:block" />
          </div>
          <aside className="tape relative mx-auto mt-10 max-w-md -rotate-1 border border-line bg-cream p-6 paper-shadow">
            <p className="font-serif text-xl font-semibold text-forest">{copy.asideTitle}</p>
            <p className="mt-2 text-[1.02rem] text-ink/85">{copy.aside}</p>
          </aside>
        </div>
      </Container>
    </section>
  );
}
