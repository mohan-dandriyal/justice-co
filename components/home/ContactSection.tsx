import { contact } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { OfficeInfo } from "@/components/contact/OfficeInfo";

export function ContactSection() {
  return (
    <section className="section section-alt contact-section">
      <Container>
        <SectionHeader {...contact.section} align="center" />
        <div className="contact-split">
          <Reveal direction="left" className="contact-col">
            <OfficeInfo />
          </Reveal>
          <Reveal direction="right" className="contact-col form-card">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
