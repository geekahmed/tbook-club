"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { buttonClass } from "@/components/ui/ui";
import { locales, localePath, otherLocale, type Locale } from "@/i18n/config";
import type { Messages } from "@/content/en";

export function Header({ copy, locale }: { copy: Messages["nav"]; locale: Locale }) {
  const other = otherLocale(locale);
  const href = (path: string) => localePath(locale, path);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // Escape closes the menu and returns focus to the button.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-forest/15 bg-cream/95 backdrop-blur-[2px]">
      <a
        href="#main"
        className="absolute start-3 top-3 z-50 -translate-y-20 rounded-md bg-forest px-4 py-2 font-semibold text-paper focus:translate-y-0"
      >
        {copy.skip}
      </a>
      <div className="mx-auto flex h-[4.25rem] w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={href("/")} className="text-forest" aria-label="T-Book Club">
          <Logo />
        </Link>

        <nav aria-label={copy.label} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-[0.95rem] font-medium">
            {copy.items.map((item) => (
              <li key={item.href}>
                <Link href={href(item.href)} className="py-2 text-ink hover:text-terracotta">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={localePath(other, "/")}
            lang={other}
            hrefLang={other}
            aria-label={copy.switchLabel}
            className="rounded-md px-2 py-2 text-[0.95rem] font-semibold text-forest underline-offset-4 hover:text-terracotta hover:underline"
          >
            {locales[other].label}
          </Link>
          <Link href={href("/#join")} className={buttonClass("primary", "whitespace-nowrap max-[479px]:hidden !px-4 !py-2.5 !text-[0.92rem] sm:!px-5 sm:!text-[0.98rem]")}>
            {copy.join}
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border-2 border-forest text-forest lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? copy.menuClose : copy.menuOpen}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" ref={panelRef} className="border-t-2 border-forest/15 bg-cream lg:hidden">
          <nav aria-label={copy.label} className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            <ul className="space-y-1">
              {copy.items.map((item) => (
                <li key={item.href}>
                  <Link href={href(item.href)} onClick={() => setOpen(false)} className="block rounded-md px-2 py-3 font-serif text-xl text-forest hover:bg-sand">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={href("/#join")} onClick={() => setOpen(false)} className={buttonClass("primary", "mt-4 w-full")}>
              {copy.join}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
