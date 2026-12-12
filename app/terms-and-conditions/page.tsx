import { termsConditions as policy } from "@/data/template-app.json";
import { PolicyPage } from "@/components/common/PolicyPage";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(policy, "/terms-and-conditions");

export default function Page() {
  return <PolicyPage policy={policy} />;
}
