import { Container, SectionHeading, ButtonLink, buttonClass } from "@/components/ui/ui";
import { EventRegisterForm } from "@/components/forms/simple-forms";
import { events, eventTypes } from "@/config/events";
import { formatDate, isUpcoming } from "@/lib/format";
import { localize } from "@/i18n/localize";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export function Events({ copy, forms, locale }: { copy: Messages["events"]; forms: Messages["forms"]; locale: Locale }) {
  const upcoming = events.filter((e) => isUpcoming(e.date)).sort((a, b) => a.date.localeCompare(b.date));

  return (
    <section id="events" aria-labelledby="events-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="events-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />

        {upcoming.length === 0 ? (
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative border-2 border-dashed border-forest/50 bg-paper p-7 sm:p-10">
              <h3 className="font-serif text-2xl font-semibold text-forest sm:text-3xl">{copy.emptyTitle}</h3>
              <p className="mt-3 max-w-lg text-ink/85">{copy.emptyBody}</p>
              <ButtonLink href="#join" className="mt-6">
                {copy.emptyCta}
              </ButtonLink>
            </div>
            <div>
              <h3 className="font-hand text-2xl text-terracotta">{copy.typesTitle}</h3>
              <ul className="mt-3 divide-y divide-forest/15 border-y border-forest/15">
                {eventTypes.map((type) => (
                  <li key={type} className="py-3 font-serif text-lg text-forest">
                    {copy.types[type]}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <ul className="mt-12 space-y-6">
            {upcoming.map((event) => (
              <li key={event.id}>
                <article className="grid gap-6 border-2 border-forest bg-paper p-6 sm:p-8 md:grid-cols-[1fr_16rem]">
                  <div>
                    <p className="font-hand text-2xl text-terracotta">{copy.types[event.type]}</p>
                    <h3 className="font-serif text-2xl font-semibold text-forest">{localize(event.title, locale)}</h3>
                    <p className="mt-2 text-ink/85">{localize(event.description, locale)}</p>
                    {event.registrationUrl ? (
                      <a href={event.registrationUrl} className={buttonClass("primary", "mt-5")} rel="noopener noreferrer">
                        {copy.register}
                      </a>
                    ) : (
                      <EventRegisterForm eventId={event.id} copy={copy} forms={forms} />
                    )}
                  </div>
                  <dl className="space-y-2 text-[0.97rem]">
                    <Row label={copy.fields.date} value={formatDate(event.date, locale)} />
                    <Row label={copy.fields.time} value={localize(event.time, locale)} />
                    <Row label={copy.fields.location} value={localize(event.location, locale)} />
                    {event.host && <Row label={copy.fields.host} value={localize(event.host, locale)} />}
                  </dl>
                </article>
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-bold uppercase tracking-wider text-muted">{label}</dt>
      <dd className="font-semibold text-forest">{value}</dd>
    </div>
  );
}
