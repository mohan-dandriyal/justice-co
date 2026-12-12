import { contact as content } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { ContactSection } from "@/components/home/ContactSection";
import { FAQSection } from "@/components/home/FAQSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/contact");

export default function ContactPage() {
  return (
    <>
      <InnerPageBanner page={content} />
      <ContactSection />
      {content.office.mapUrl && (
        <section className="section">
          <Container>
            <h2>Office location</h2>
            <iframe
              className="office-map"
              title="Office location on Google Maps"
              src={content.office.mapUrl}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </Container>
        </section>
      )}
      <FAQSection />
    </>
  );
}
