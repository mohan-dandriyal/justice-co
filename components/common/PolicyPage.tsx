import { ui } from "@/data/template-app.json";
import { Container } from "./Container";
import { InnerPageBanner } from "./InnerPageBanner";
import { TableOfContents, TextSections } from "./TextSections";
import type { PageContent, TextSection } from "@/types/content";

export function PolicyPage({
  policy,
}: {
  policy: PageContent & { updated: string; sections: TextSection[] };
}) {
  return (
    <>
      <InnerPageBanner page={policy} />
      <section className="section">
        <Container className="detail-layout policy-layout">
          <article className="detail-main">
            <p className="form-notice">
              {ui.detail.lastUpdated} {policy.updated}
            </p>
            <TextSections numbered sections={policy.sections} />
          </article>
          <aside className="sticky-aside">
            <TableOfContents sections={policy.sections} title={ui.detail.onThisPage} />
          </aside>
        </Container>
      </section>
    </>
  );
}
