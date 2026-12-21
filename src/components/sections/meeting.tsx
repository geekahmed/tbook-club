import { Container, SectionHeading } from "@/components/ui/ui";
import { meetingDetails, meetingSteps } from "@/config/meeting";
import { fill } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { localize } from "@/i18n/localize";
import type { Messages } from "@/content/en";

export function Meeting({ copy, common, locale }: { copy: Messages["meeting"]; common: Messages["common"]; locale: Locale }) {
  const detailRows = (["day", "time", "duration", "venue"] as const).map((key) => ({
    label: copy.details[key],
    value: localize(meetingDetails[key] ?? undefined, locale) || null,
  }));

  return (
    <section aria-labelledby="meeting-title" className="bg-forest py-20 text-cream sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <SectionHeading
            id="meeting-title"
            kicker={copy.kicker}
            kickerClassName="text-mustard"
            title={<span className="text-cream">{copy.title}</span>}
            intro={<span className="text-cream/80">{copy.intro}</span>}
          />
          <div className="mt-10 border-2 border-dashed border-cream/40 p-6">
            <h3 className="font-serif text-xl font-semibold text-mustard">{copy.detailsTitle}</h3>
            <dl className="mt-4 space-y-2">
              {detailRows.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-6 border-b border-cream/15 pb-2">
                  <dt className="text-cream/75">{row.label}</dt>
                  <dd className={row.value ? "font-semibold" : "italic text-cream/70"}>{row.value ?? common.toBeAnnounced}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-sm text-cream/75">{copy.detailsNote}</p>
          </div>
        </div>

        <div>
          <h3 className="sr-only">{copy.stepsTitle}</h3>
          <ol className="relative space-y-7 border-s-2 border-dotted border-cream/40 ps-8">
            {meetingSteps.map((step, i) => {
              const text = copy.steps[step.id];
              return (
                <li key={step.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -start-[2.9rem] top-0 flex h-9 w-9 items-center justify-center rounded-full bg-mustard font-serif text-lg font-bold text-ink"
                  >
                    {i + 1}
                  </span>
                  <h4 className="font-serif text-xl font-semibold leading-snug sm:text-2xl">{text.title}</h4>
                  <p className="mt-1 text-cream/80">{text.body}</p>
                  {step.minutes && <p className="mt-1 font-hand text-xl text-mustard">{fill(copy.minutes, { n: step.minutes })}</p>}
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
