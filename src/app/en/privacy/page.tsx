import { PrivacyPage, legalTitle } from "@/components/page/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "privacy/", legalTitle("en", "privacy"));

export default function Page() {
  return <PrivacyPage locale="en" />;
}
