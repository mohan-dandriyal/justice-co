import "../styles/testimonials.css";
import { contact, testimonials as content } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { Reveal } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { TestimonialForm } from "@/components/testimonials/TestimonialForm";
import { TestimonialRow } from "@/components/testimonials/TestimonialRow";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/testimonials");

const perRow = 5;

export default function TestimonialsPage() {
  const rows = Array.from({ length: Math.ceil(content.items.length / perRow) }, (_, index) =>
    content.items.slice(index * perRow, index * perRow + perRow),
  );

  return (
    <>
      <InnerPageBanner page={content} eyebrow={content.eyebrow} />
      <section className="section section-alt testimonials-section">
        <Container>
          <SectionHeader {...content.intro} align="center" />
          <Reveal>
            <p className="form-notice testimonial-notice">{content.notice}</p>
          </Reveal>
          <div className="testimonial-rows">
            {rows.map((row, index) => (
              <Reveal key={row[0].name} delay={index * 0.08}>
                <TestimonialRow items={row} ratingLabel={content.ratingLabel} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section" id="leave-testimonial">
        <Container className="testimonial-form-layout">
          <SectionHeader {...content.form} />
          <Reveal direction="right" className="form-card">
            <TestimonialForm content={content.form} email={contact.office.email} />
          </Reveal>
        </Container>
      </section>
      <ConsultationSection />
    </>
  );
}
