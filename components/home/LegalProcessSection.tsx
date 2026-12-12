import { home } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";

export function LegalProcessSection() {
  const process = home.process;
  return (
    <section className="section section-alt process-section">
      <Container>
        <SectionHeader {...process} align="center" />
        <div className="process-wrap">
          <Reveal direction="clipLeft" duration={1.6} className="process-line" amount={0.5}>
            <span />
          </Reveal>
          <RevealGroup as="ol" className="process" stagger={0.18} amount={0.3}>
            {process.items.map(({ title, description }, index) => (
              <RevealItem as="li" key={title}>
                <span className="process-marker" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Container>
    </section>
  );
}
