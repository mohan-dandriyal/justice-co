import { home, practiceAreas as practice } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { PracticeAreaCard } from "@/components/practice-areas/PracticeAreaCard";

export function PracticeAreasSection() {
  const intro = home.practice;
  return (
    <section className="section section-alt expertise-section">
      <Container>
        <div className="split-heading">
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{intro.eyebrow}</p>
            <h2>{intro.title}</h2>
          </Reveal>
          <Reveal delay={0.15} className="split-heading-aside">
            <p className="section-description">{intro.description}</p>
            <PrimaryButton link={intro.action} outline />
          </Reveal>
        </div>
        <RevealGroup className="practice-grid" stagger={0.07}>
          {practice.items.map((entry, index) => (
            <RevealItem key={entry.slug}>
              <PracticeAreaCard entry={entry} action={practice.action} index={index} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
