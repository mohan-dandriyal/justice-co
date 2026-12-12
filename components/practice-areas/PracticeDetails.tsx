import {
  attorneys,
  practiceAreas as practice,
  common as brand,
  contact,
  ui,
} from "@/data/template-app.json";
import Link from "next/link";
import { Check, Mail, Phone } from "lucide-react";
import { Container } from "@/components/common/Container";
import { FAQAccordion } from "@/components/common/FAQAccordion";
import { Photo } from "@/components/common/Photo";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal, RevealGroup, RevealItem } from "@/components/common/Reveal";
import { TextSections } from "@/components/common/TextSections";
import { ConsultationForm } from "@/components/contact/ConsultationForm";
import { LegalProcessSection } from "@/components/home/LegalProcessSection";
import { AttorneyCard } from "@/components/attorneys/AttorneyCard";
import { PracticeAreaCard } from "./PracticeAreaCard";
import type { Entry, Detail } from "@/types/content";

export function PracticeDetails({ entry, detail }: { entry: Entry; detail: Detail }) {
  const labels = ui.detail;
  const otherAreas = practice.items.filter(({ slug }) => slug !== entry.slug);
  const directAttorneys = attorneys.items.filter(({ practice }) => practice === entry.slug);
  const relatedAttorneys = directAttorneys.length ? directAttorneys : attorneys.items.slice(0, 3);
  const relatedAreas = [...otherAreas]
    .sort(
      (left, right) =>
        Number(right.category === entry.category) - Number(left.category === entry.category),
    )
    .slice(0, 3);

  return (
    <>
      <section className="section">
        <Container className="detail-layout">
          <div className="detail-main">
            <Reveal direction="clip" duration={1.2}>
              <Photo
                image={entry.image}
                className="detail-photo"
                sizes="(max-width: 900px) 92vw, 60vw"
              />
            </Reveal>
            <Reveal>
              <TextSections sections={detail.sections} />
            </Reveal>
            <section>
              <Reveal>
                <h2>{labels.services}</h2>
              </Reveal>
              <RevealGroup as="ul" className="service-list">
                {detail.services?.map((item, index) => (
                  <RevealItem as="li" key={item}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    {item}
                  </RevealItem>
                ))}
              </RevealGroup>
            </section>
            <section>
              <Reveal>
                <h2>{labels.assistance}</h2>
              </Reveal>
              <RevealGroup as="ul" className="bullet-list">
                {detail.assistance?.map((item) => (
                  <RevealItem as="li" key={item}>
                    <Check size={17} aria-hidden="true" />
                    {item}
                  </RevealItem>
                ))}
              </RevealGroup>
            </section>
            {detail.faqs && (
              <section>
                <Reveal>
                  <h2>{labels.faqs}</h2>
                </Reveal>
                <FAQAccordion items={detail.faqs} />
              </section>
            )}
          </div>
          <aside className="sticky-aside">
            <nav className="table-of-contents" aria-label={labels.otherAreas}>
              <h2>{labels.otherAreas}</h2>
              <ul>
                {otherAreas.map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={`/practice-areas/${slug}`}>{title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="aside-cta dark-section">
              <h2>{labels.needHelp}</h2>
              <p>{labels.needHelpText}</p>
              <p className="aside-contact">
                <Mail size={16} aria-hidden="true" /> {contact.office.email}
              </p>
              <p className="aside-contact">
                <Phone size={16} aria-hidden="true" /> {contact.office.phone}
              </p>
              <PrimaryButton link={{ ...brand.consultation, href: "#request-consultation" }} />
            </div>
          </aside>
        </Container>
      </section>
      <LegalProcessSection />
      <section className="section">
        <Container>
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{attorneys.eyebrow}</p>
            <h2>{directAttorneys.length ? labels.relatedAttorneys : labels.ourAttorneys}</h2>
          </Reveal>
          <RevealGroup className="attorney-grid">
            {relatedAttorneys.map((attorney) => (
              <RevealItem key={attorney.slug}>
                <AttorneyCard entry={attorney} action={attorneys.action} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
      <section className="section section-alt">
        <Container>
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{practice.eyebrow}</p>
            <h2>{labels.relatedAreas}</h2>
          </Reveal>
          <RevealGroup className="practice-grid practice-grid-three">
            {relatedAreas.map((area) => (
              <RevealItem key={area.slug}>
                <PracticeAreaCard entry={area} action={practice.action} />
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
      <section className="section" id="request-consultation">
        <Container className="narrow form-section">
          <Reveal as="header" className="section-header is-center">
            <h2>{labels.requestConsultation}</h2>
          </Reveal>
          <ConsultationForm practice={entry.slug} />
        </Container>
      </section>
    </>
  );
}
