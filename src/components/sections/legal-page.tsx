import Link from "next/link";
import { Container } from "@/components/ui/ui";
import { localePath, type Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

type LegalCopy = { title: string; sections: { h: string; p: string[] }[] };

export function LegalPage({ doc, banner, updated, backLabel, locale }: { doc: LegalCopy; banner: string; updated: string; backLabel: string; locale: Locale }) {
  return (
    <Container className="max-w-3xl py-16 sm:py-20">
      <p className="border-s-4 border-mustard bg-paper px-4 py-3 text-[0.97rem]">{banner}</p>
      <h1 className="mt-8 font-serif text-4xl font-semibold tracking-tight text-forest sm:text-5xl">{doc.title}</h1>
      <p className="mt-2 text-sm text-muted">{updated}</p>
      <div className="mt-10 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="font-serif text-2xl font-semibold text-forest">{s.h}</h2>
            {s.p.map((para) => (
              <p key={para} className="mt-2 text-ink/90">
                {para}
              </p>
            ))}
          </section>
        ))}
      </div>
      <Link href={localePath(locale, "/")} className="mt-12 inline-block font-semibold text-forest underline underline-offset-4 hover:text-terracotta">
        {backLabel}
      </Link>
    </Container>
  );
}

export type { Messages };
