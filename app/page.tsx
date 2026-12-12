import { home, ui } from "@/data/template-app.json";
import { AboutSection } from "@/components/home/AboutSection";
import { AttorneysSection } from "@/components/home/AttorneysSection";
import { CaseStudiesSection } from "@/components/home/CaseStudiesSection";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { FAQSection } from "@/components/home/FAQSection";
import { HeroSection } from "@/components/home/HeroSection";
import { LegalInsightsSection } from "@/components/home/LegalInsightsSection";
import { LegalProcessSection } from "@/components/home/LegalProcessSection";
import { PracticeAreasSection } from "@/components/home/PracticeAreasSection";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(home, "/");

export default function HomePage() {
  return (
    <>
      <HeroSection slides={home.hero} actions={home.heroActions} labels={ui.hero} />
      <AboutSection />
      <PracticeAreasSection />
      <WhyChooseSection />
      <AttorneysSection />
      <LegalProcessSection />
      <CaseStudiesSection />
      <LegalInsightsSection />
      <FAQSection />
      <ConsultationSection />
    </>
  );
}
