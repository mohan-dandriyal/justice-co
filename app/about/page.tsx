import { about as content } from "@/data/template-app.json";
import { FirmOverview } from "@/components/about/FirmOverview";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { AttorneysSection } from "@/components/home/AttorneysSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { LegalProcessSection } from "@/components/home/LegalProcessSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/about");

export default function AboutPage() {
  return (
    <>
      <InnerPageBanner page={content} />
      <FirmOverview />
      <AttorneysSection />
      <LegalProcessSection />
      <ConsultationSection />
    </>
  );
}
