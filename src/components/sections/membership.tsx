import { Container, SectionHeading } from "@/components/ui/ui";
import { ChoosePlanLink } from "@/components/forms/choose-plan-link";
import { plans, savingsVersusMonthly, pricePerMonth, inclusions } from "@/config/plans";
import { siteConfig } from "@/config/site";
import { formatEgp } from "@/lib/format";
import { fill } from "@/i18n";
import type { Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";
import { formatNumber } from "@/lib/format";

export function Membership({ copy, locale }: { copy: Messages["membership"]; locale: Locale }) {
  const single = plans.find((p) => p.id === "single")!;
  const regular = plans.filter((p) => p.id !== "single");

  return (
    <section id="membership" aria-labelledby="membership-title" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading id="membership-title" kicker={copy.kicker} title={copy.title} intro={copy.intro} />

        {!siteConfig.pricingConfirmed && (
          <p className="mt-6 max-w-2xl border-s-4 border-mustard bg-cream px-4 py-3 text-[0.98rem]">{copy.draftNotice}</p>
        )}

        {/* Single meeting: a quiet banner, since it is the "try first" option */}
        <div className="mt-12 grid items-center gap-6 border-2 border-dashed border-forest/50 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
          <div>
            <p className="font-hand text-2xl text-terracotta">{copy.singleTitle}</p>
            <h3 className="font-serif text-2xl font-semibold text-forest">
              {copy.plans.single.name} <span className="text-terracotta">— {formatEgp(single.price, locale)}</span>
            </h3>
            <p className="mt-2 max-w-2xl text-ink/85">{copy.plans.single.blurb}</p>
          </div>
          <ChoosePlanLink plan="single">{copy.choose}</ChoosePlanLink>
        </div>

        {/* Three regular memberships, set as columns separated by rules */}
        <ul className="mt-10 grid border-2 border-forest bg-cream md:grid-cols-3 md:divide-x-2 md:divide-forest rtl:md:divide-x-reverse">
          {regular.map((plan) => {
            const text = copy.plans[plan.id];
            const savings = savingsVersusMonthly(plan);
            const perMonth = pricePerMonth(plan);
            return (
              <li key={plan.id} className="flex flex-col p-6 sm:p-8 max-md:border-b-2 max-md:border-forest max-md:last:border-b-0">
                <h3 className="font-serif text-2xl font-semibold text-forest">{text.name}</h3>
                <p className="mt-1 text-muted">{text.blurb}</p>
                <p className="mt-5 font-serif text-5xl font-semibold leading-none text-forest">
                  {formatNumber(plan.price, locale)}
                  <span className="ms-2 text-xl font-medium text-terracotta">{copy.currency}</span>
                </p>
                <p className="mt-1 text-sm text-muted">{text.unit}</p>
                {savings > 0 && (
                  <p className="mt-3 inline-block self-start bg-mustard/60 px-2 py-0.5 text-[0.93rem] font-semibold">
                    {fill(copy.save, { amount: formatEgp(savings, locale) })}
                  </p>
                )}
                {perMonth && plan.months > 1 && <p className="mt-2 text-sm text-muted">{fill(copy.perMonth, { amount: formatEgp(perMonth, locale) })}</p>}
                <ul className="mt-5 flex-1 space-y-2 text-[0.97rem]">
                  {text.benefits.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <svg viewBox="0 0 20 20" className="mt-1.5 h-4 w-4 shrink-0 text-terracotta" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3 10.5l4.5 4.5L17 5" />
                      </svg>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-7">
                  <ChoosePlanLink plan={plan.id} tone={plan.id === "monthly" ? "primary" : "secondary"}>
                    {copy.choose}
                  </ChoosePlanLink>
                </div>
              </li>
            );
          })}
        </ul>

        {/* What's included and what isn't */}
        <div className="mt-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-forest">{copy.inclusionsTitle}</h3>
            <p className="mt-2 text-muted">{copy.inclusionsIntro}</p>
          </div>
          <dl className="divide-y divide-forest/15 border-y border-forest/15">
            {inclusions.map(({ id, status }) => (
              <div key={id} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="font-semibold text-forest">
                  {copy.inclusionLabels[id]}
                  <span className={`ms-3 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${status === "included" ? "bg-sage text-forest-deep" : status === "separate" ? "bg-sand text-ink" : "border border-forest/40 text-muted"}`}>
                    {copy.inclusionStatus[status]}
                  </span>
                </dt>
                <dd className="text-ink/85">{copy.inclusionNotes[id][status]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
