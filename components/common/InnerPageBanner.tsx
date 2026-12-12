import { Container } from "./Container";
import { Breadcrumb } from "./Breadcrumb";
import { Photo } from "./Photo";
import { Reveal } from "./Reveal";
import type { LinkItem, PageContent } from "@/types/content";

export function InnerPageBanner({
  page,
  parent,
  eyebrow = "Justice & Co.",
}: {
  page: PageContent;
  parent?: LinkItem;
  eyebrow?: string;
}) {
  return (
    <section className="inner-banner" data-parallax>
      <Photo image={page.image} sizes="100vw" preload className="banner-photo" />
      <span className="banner-shade" aria-hidden="true" />
      <Container className="banner-copy">
        <Reveal direction="fade" duration={0.6}>
          <Breadcrumb title={page.title} parent={parent} />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{page.title}</h1>
          <p className="banner-description">{page.description}</p>
        </Reveal>
      </Container>
    </section>
  );
}
