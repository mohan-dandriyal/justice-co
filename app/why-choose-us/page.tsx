import { whyChooseUs as content } from "@/data/template-app.json";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { FAQSection } from "@/components/home/FAQSection";
import { LegalProcessSection } from "@/components/home/LegalProcessSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/why-choose-us");

export default function WhyChoosePage() {
  return (
    <>
      <InnerPageBanner page={content} />
      <WhyChooseSection showLink={false} />
      <LegalProcessSection />
      <FAQSection />
      <ConsultationSection />
    </>
  );
}
