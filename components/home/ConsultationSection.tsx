import { home } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal } from "@/components/common/Reveal";

export function ConsultationSection() {
  const content = home.consultation;
  return (
    <section className="consultation-band dark-section" data-parallax>
      <Photo image={content.image} sizes="100vw" className="consultation-bg" />
      <Container className="consultation-copy">
        <Reveal direction="scale" className="consultation-inner">
          <span className="gold-rule" aria-hidden="true" />
          <p className="eyebrow">{content.eyebrow}</p>
          <h2>{content.title}</h2>
          <p className="section-description">{content.description}</p>
          <div className="button-group">
            <PrimaryButton link={content.action} />
            <PrimaryButton link={content.secondaryAction} outline />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
