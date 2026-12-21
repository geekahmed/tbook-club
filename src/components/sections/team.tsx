import Image from "next/image";
import { Container, SectionHeading } from "@/components/ui/ui";
import { assetPath } from "@/config/site";
import { team } from "@/config/team";
import { localize } from "@/i18n/localize";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export function Team({ copy, locale }: { copy: Messages["team"]; locale: Locale }) {
  return (
    <section aria-labelledby="team-title" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading id="team-title" kicker={copy.kicker} title={copy.title} />

        {team.length === 0 ? (
          <div className="mt-10 max-w-2xl">
            <p className="font-serif text-2xl text-forest">{copy.emptyTitle}</p>
            <p className="mt-3 text-ink/85">{copy.emptyBody}</p>
            <p className="mt-6 font-hand text-2xl text-terracotta">{copy.helpTitle}</p>
            <p className="text-ink/85">{copy.helpBody}</p>
          </div>
        ) : (
          <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((person) => (
              <li key={localize(person.name, "en")}>
                <article>
                  {person.photo && (
                    <Image src={assetPath(person.photo.src)} alt={localize(person.photo.alt, locale)} width={person.photo.width} height={person.photo.height} className="aspect-[4/5] w-full object-cover" sizes="(min-width: 1024px) 20rem, (min-width: 640px) 45vw, 90vw" />
                  )}
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-forest">{localize(person.name, locale)}</h3>
                  <p className="font-hand text-xl text-terracotta">{localize(person.role, locale)}</p>
                  <p className="mt-2 text-ink/85">{localize(person.bio, locale)}</p>
                  {person.links && (
                    <ul className="mt-3 flex flex-wrap gap-4 text-sm">
                      {person.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} className="underline underline-offset-4 hover:text-terracotta" rel="noopener noreferrer" target="_blank">
                            {localize(l.label, locale)}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
