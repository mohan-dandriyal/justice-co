import { caseStudies as content, home, ui } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { CaseStudyCard } from "@/components/case-studies/CaseStudyCard";

export function CaseStudiesSection() {
  const intro = home.casesSection;
  return (
    <section className="section cases-section">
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
        <RevealGroup className="card-grid">
          {content.items.slice(0, 3).map((entry) => (
            <RevealItem key={entry.slug}>
              <CaseStudyCard entry={entry} badge={ui.cards.illustrative} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
