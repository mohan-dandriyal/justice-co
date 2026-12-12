import { consultation as content } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { Reveal } from "@/components/common/Reveal";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { OfficeInfo } from "@/components/contact/OfficeInfo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/consultation");

export default function ConsultationPage() {
  const intro = content.intro;
  return (
    <>
      <InnerPageBanner page={content} eyebrow={content.eyebrow} />
      <section className="section section-alt">
        <Container className="consultation-layout">
          <Reveal direction="left" className="consultation-aside">
            <header className="section-header">
              <p className="eyebrow">{intro.eyebrow}</p>
              <h2>{intro.title}</h2>
            </header>
            <ol className="consultation-steps">
              {intro.points.map((point, index) => (
                <li key={point}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {point}
                </li>
              ))}
            </ol>
            <OfficeInfo />
          </Reveal>
          <Reveal direction="right" className="form-card">
            <ConsultationForm />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
