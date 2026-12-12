import { blog as content, home } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { BlogCard } from "@/components/blog/BlogCard";

export function LegalInsightsSection() {
  const intro = home.insightsSection;
  return (
    <section className="section section-alt insights-section">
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
              <BlogCard entry={entry} />
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
