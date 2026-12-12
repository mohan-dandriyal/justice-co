import { privacyPolicy as policy } from "@/data/template.json";
import { PolicyPage } from "@/components/common/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(policy, "/privacy-policy");

export default function Page() {
  return <PolicyPage policy={policy} />;
}
