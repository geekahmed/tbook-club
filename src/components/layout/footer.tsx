import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/ui";
import { SocialLinks } from "./social-links";
import { siteConfig } from "@/config/site";
import { getPlan } from "@/config/plans";
import { formatEgp } from "@/lib/format";
import { fill } from "@/i18n";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export function Footer({ copy, nav, common, locale }: { copy: Messages["footer"]; nav: Messages["nav"]; common: Messages["common"]; locale: Locale }) {
  const href = (path: string) => localePath(locale, path);
  return (
    <footer className="mt-24 bg-forest-deep text-cream">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo variant="mono" />
          <p className="mt-4 max-w-xs text-[0.97rem] text-cream/80">{copy.description}</p>
        </div>

        <nav aria-label={copy.exploreTitle}>
          <h2 className="font-serif text-lg font-semibold text-mustard">{copy.exploreTitle}</h2>
          <ul className="mt-3 space-y-2 text-[0.97rem]">
            {nav.items.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} className="hover:text-mustard hover:underline underline-offset-4">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-serif text-lg font-semibold text-mustard">{copy.membershipTitle}</h2>
          <p className="mt-3 text-[0.97rem] text-cream/80">{fill(copy.membershipBody, { price: formatEgp(getPlan("single").price, locale) })}</p>
          <Link href={href("/#membership")} className="mt-3 inline-block font-semibold underline underline-offset-4 hover:text-mustard">
            {copy.membershipLink}
          </Link>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold text-mustard">{copy.followTitle}</h2>
          <SocialLinks className="mt-3 space-y-2 text-[0.97rem]" showMissing missingLabel={common.comingSoon} linkClassName="hover:text-mustard hover:underline underline-offset-4" />
        </div>
      </Container>

      <div className="border-t border-cream/15">
        <Container className="flex flex-col gap-4 py-6 text-sm text-cream/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{fill(copy.rights, { year: new Date().getFullYear(), club: siteConfig.name })}</p>
          <ul className="flex gap-5">
            <li>
              <Link href={href("/privacy/")} className="hover:text-mustard hover:underline underline-offset-4">
                {copy.privacy}
              </Link>
            </li>
            <li>
              <Link href={href("/terms/")} className="hover:text-mustard hover:underline underline-offset-4">
                {copy.terms}
              </Link>
            </li>
          </ul>
        </Container>
      </div>

      <div className="bg-forest py-10 text-center">
        <p className="font-hand text-4xl text-mustard sm:text-5xl">{copy.closing}</p>
      </div>
    </footer>
  );
}
