import { TermsPage, legalTitle } from "@/components/page/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "terms/", legalTitle("en", "terms"));

export default function Page() {
  return <TermsPage locale="en" />;
}
