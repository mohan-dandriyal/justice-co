import { about, home } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { SectionHeader } from "@/components/common/SectionHeader";

export function FirmOverview() {
  return (
    <>
      <section className="section">
        <Container className="firm-overview">
          <div className="firm-introduction">
            <SectionHeader {...about.introduction} />
            {about.introduction.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={0.1 * index}>
                <p className={index === 0 ? "lead-copy" : "body-copy"}>{paragraph}</p>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <PrimaryButton link={home.heroActions[0]} outline />
            </Reveal>
          </div>
          <div className="firm-visual" data-parallax>
            <Reveal direction="clip" duration={1.3}>
              <Photo
                image={about.storyImage}
                className="firm-photo"
                sizes="(max-width: 900px) 92vw, 45vw"
              />
            </Reveal>
            <span className="about-frame" aria-hidden="true" />
          </div>
        </Container>
      </section>
      <section className="section section-alt">
        <Container>
          <SectionHeader
            title={about.approachTitle}
            eyebrow={about.approachEyebrow}
            align="center"
          />
          <RevealGroup className="firm-principles">
            {about.sections.map(({ heading, text }, index) => (
              <RevealItem as="article" key={heading}>
                <span className="principle-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{heading}</h3>
                <p>{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
    </>
  );
}
