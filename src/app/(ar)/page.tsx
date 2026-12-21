import { HomePage } from "@/components/page/home";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("ar");

export default function Page() {
  return <HomePage locale="ar" />;
}
