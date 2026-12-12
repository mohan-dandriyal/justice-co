import { common, ui } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { PrimaryButton } from "@/components/common/PrimaryButton";

export default function NotFoundPage() {
  return (
    <section className="not-found dark-section">
      <Container className="not-found-inner">
        <p className="not-found-code" aria-hidden="true">
          {ui.notFound.code}
        </p>
        <p className="eyebrow">{ui.notFound.code}</p>
        <h1>{common.notFound.title}</h1>
        <p className="section-description">{common.notFound.description}</p>
        <PrimaryButton link={common.notFound.action} />
      </Container>
    </section>
  );
}
