import { PrivacyPage, legalTitle } from "@/components/page/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar", "privacy/", legalTitle("ar", "privacy"));

export default function Page() {
  return <PrivacyPage locale="ar" />;
}
