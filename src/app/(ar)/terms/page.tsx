import { TermsPage, legalTitle } from "@/components/page/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "terms/", legalTitle("ar", "terms"));

export default function Page() {
  return <TermsPage locale="ar" />;
}
