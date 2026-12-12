import { faq, home } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal } from "@/components/common/Reveal";

export function FAQSection() {
  const intro = home.faq;
  return (
    <section className="section faq-section">
      <Container className="faq-grid">
        <div className="faq-intro">
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{intro.eyebrow}</p>
            <h2>{intro.title}</h2>
            <p className="section-description">{intro.description}</p>
          </Reveal>
          <Reveal direction="clip" duration={1.2} className="faq-photo-wrap" amount={0.3}>
            <Photo
              image={intro.image}
              className="faq-photo"
              sizes="(max-width: 900px) 92vw, 40vw"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <PrimaryButton link={intro.action} outline />
          </Reveal>
        </div>
        <Reveal direction="right" className="faq-list">
          <FAQAccordion items={faq.items.slice(0, 7)} />
        </Reveal>
      </Container>
    </section>
  );
}
