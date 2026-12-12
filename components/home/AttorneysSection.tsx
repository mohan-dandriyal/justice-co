import { attorneys, home, ui } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { Reveal } from "@/components/common/Reveal";
import { AttorneyCard } from "@/components/attorneys/AttorneyCard";
import { AttorneySlider } from "@/components/attorneys/AttorneySlider";

export function AttorneysSection() {
  const intro = home.attorneysSection;
  return (
    <section className="section attorneys-section">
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
        <Reveal delay={0.1}>
          <AttorneySlider
            previous={ui.hero.previous}
            next={ui.hero.next}
            slides={attorneys.items.map((entry) => ({
              key: entry.slug,
              card: <AttorneyCard entry={entry} action={attorneys.action} />,
            }))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
