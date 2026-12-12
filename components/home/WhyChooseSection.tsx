import { common as brand, whyChooseUs as content } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { LegalIcon } from "@/components/common/LegalIcon";

export function WhyChooseSection({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="section dark-section why-section">
      <Container className="why-grid">
        <div className="why-visual" data-parallax>
          <Reveal direction="clipLeft" duration={1.3} className="why-portrait-wrap">
            <Photo
              image={content.portrait}
              className="why-portrait"
              sizes="(max-width: 900px) 92vw, 38vw"
            />
          </Reveal>
          <span className="why-frame" aria-hidden="true" />
        </div>
        <div className="why-copy">
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{content.eyebrow}</p>
            <h2>{content.title}</h2>
            <p className="section-description">{content.description}</p>
          </Reveal>
          <RevealGroup className="feature-grid">
            {content.features.map(({ icon, title, description }, index) => {
              return (
                <RevealItem as="article" key={title} className="feature-item">
                  <div className="feature-head">
                    <span className="feature-icon">
                      <LegalIcon name={icon} strokeWidth={1.3} />
                    </span>
                    <span className="feature-number">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </RevealItem>
              );
            })}
          </RevealGroup>
          {showLink && (
            <Reveal delay={0.2}>
              <PrimaryButton link={brand.why} />
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
