import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Tone = "primary" | "secondary" | "ghost" | "light";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-[0.98rem] font-semibold leading-none transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60";

const tones: Record<Tone, string> = {
  primary: "bg-terracotta text-paper hover:bg-terracotta-deep",
  secondary: "border-2 border-forest text-forest hover:bg-forest hover:text-paper",
  ghost: "text-forest underline decoration-2 underline-offset-4 hover:text-terracotta px-1",
  light: "bg-paper text-forest hover:bg-sand",
};

export const buttonClass = (tone: Tone = "primary", extra = "") => `${base} ${tones[tone]} ${extra}`;

export function ButtonLink({
  tone = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { tone?: Tone }) {
  return <Link {...props} className={buttonClass(tone, className)} />;
}

export function Button({
  tone = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & { tone?: Tone }) {
  return <button type="button" {...props} className={buttonClass(tone, className)} />;
}

export function Container({ className = "", children }: { className?: string; children: ReactNode }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Small handwritten label above a heading. */
export function Kicker({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`font-hand text-2xl leading-none ${className.includes("text-") ? "" : "text-terracotta"} ${className}`}>{children}</p>;
}

export function SectionHeading({
  kicker,
  title,
  intro,
  id,
  className = "",
  kickerClassName = "",
  as: Tag = "h2",
}: {
  kicker?: string;
  kickerClassName?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <header className={`max-w-2xl ${className}`}>
      {kicker && <Kicker className={`mb-2 ${kickerClassName}`}>{kicker}</Kicker>}
      <Tag id={id} className="font-serif text-[2rem] font-semibold leading-[1.1] tracking-tight text-forest sm:text-[2.6rem]">
        {title}
      </Tag>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </header>
  );
}
