import { home } from "@/data/template-app.json";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { LegalIcon } from "@/components/common/LegalIcon";

export function AboutSection() {
  const about = home.about;

  return (
    <section className="section about-section" id="the-firm">
      <Container className="about-grid">
        <div className="about-visual" data-parallax>
          <Reveal direction="clip" duration={1.3} className="about-main-wrap">
            <Photo
              image={about.image}
              className="about-main"
              sizes="(max-width: 900px) 92vw, 44vw"
            />
          </Reveal>
          <span className="about-frame" aria-hidden="true" />
          <Reveal direction="up" delay={0.35} className="about-secondary-wrap">
            <Photo
              image={about.secondImage}
              className="about-secondary"
              sizes="(max-width: 900px) 46vw, 20vw"
            />
          </Reveal>
          <Reveal direction="left" delay={0.55} className="about-badge">
            <Image src="/logos/logo-light.webp" alt="" width={120} height={29} aria-hidden="true" />
            <strong>{about.badge.title}</strong>
            <span>{about.badge.text}</span>
          </Reveal>
        </div>

        <div className="about-copy">
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2>{about.title}</h2>
          </Reveal>
          {about.paragraphs.map((paragraph, position) => (
            <Reveal key={paragraph} delay={0.1 + position * 0.1}>
              <p className={position === 0 ? "lead-copy" : "body-copy"}>{paragraph}</p>
            </Reveal>
          ))}
          <RevealGroup className="value-grid">
            {about.values.map(({ icon, title, description }) => {
              return (
                <RevealItem key={title} className="value-item">
                  <span className="value-icon">
                    <LegalIcon name={icon} size={20} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <Reveal delay={0.2} className="button-group">
            <PrimaryButton link={about.action} />
            <PrimaryButton link={about.secondaryAction} outline />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
