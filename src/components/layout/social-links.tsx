import type { ReactNode } from "react";
import { siteConfig, type SocialNetwork } from "@/config/site";

const labels: Record<SocialNetwork, string> = { instagram: "Instagram", facebook: "Facebook", linkedin: "LinkedIn" };

/**
 * Shows each configured social network as a link. Networks without a URL are
 * left out, or shown as plain text when `showMissing` is set.
 */
export function SocialLinks({
  className = "",
  showMissing = false,
  missingLabel,
  linkClassName = "underline underline-offset-4 hover:text-terracotta",
  render,
  renderMissing,
}: {
  className?: string;
  showMissing?: boolean;
  missingLabel?: string;
  linkClassName?: string;
  render?: (network: SocialNetwork, label: string, href: string) => ReactNode;
  renderMissing?: (label: string, missingLabel: string) => ReactNode;
}) {
  const entries = (Object.keys(siteConfig.social) as SocialNetwork[]).map((n) => ({ n, href: siteConfig.social[n], label: labels[n] }));
  return (
    <ul className={className}>
      {entries.map(({ n, href, label }) => {
        if (href) {
          return (
            <li key={n}>
              {render ? (
                render(n, label, href)
              ) : (
                <a href={href} className={linkClassName} rel="noopener noreferrer" target="_blank">
                  {label}
                </a>
              )}
            </li>
          );
        }
        if (showMissing && renderMissing) return <li key={n}>{renderMissing(label, missingLabel ?? "")}</li>;
        return showMissing ? (
          <li key={n} className="text-current/70">
            {label}
            {missingLabel && <span className="ms-2 text-sm italic opacity-75">{missingLabel}</span>}
          </li>
        ) : null;
      })}
    </ul>
  );
}
