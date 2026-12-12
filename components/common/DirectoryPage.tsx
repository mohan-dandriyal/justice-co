import { ui } from "@/data/template-app.json";
import Link from "next/link";
import { CollectionGrid } from "./CollectionGrid";
import { Container } from "./Container";
import { EntryCard } from "./EntryCard";
import { InnerPageBanner } from "./InnerPageBanner";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";
import { ConsultationSection } from "@/components/home/ConsultationSection";
import { FAQSection } from "@/components/home/FAQSection";
import { LegalProcessSection } from "@/components/home/LegalProcessSection";
import { directories, type Directory } from "@/lib/content";
import type { Entry } from "@/types/content";

export function DirectoryPage({ directory }: { directory: Directory }) {
  const { collection } = directories[directory];
  const isBlog = directory === "blog";
  const isPractice = directory === "practice-areas";
  const labels = ui.directory;

  return (
    <>
      <InnerPageBanner page={collection} eyebrow={collection.eyebrow} />
      {isBlog && (
        <section className="section">
          <Container className="blog-featured">
            <Reveal direction="left">
              <SectionHeader title={labels.featured} eyebrow={collection.eyebrow} />
              <EntryCard entry={collection.items[0]} base={directory} action={collection.action} />
            </Reveal>
            <Reveal direction="right" as="aside" className="table-of-contents recent-list">
              <h2>{labels.recent}</h2>
              <ol>
                {(collection.items as Entry[]).slice(1).map(({ slug, title, date }, index) => (
                  <li key={slug}>
                    <Link href={`/blog/${slug}`}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>
                        {title}
                        <time dateTime={date}>{date}</time>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </Reveal>
          </Container>
        </section>
      )}
      <section className={`section ${isBlog ? "section-alt" : ""}`}>
        <Container>
          <SectionHeader
            title={isBlog ? labels.all : collection.title}
            eyebrow={collection.eyebrow}
            description={isBlog ? undefined : collection.description}
          />
          <CollectionGrid
            entries={collection.items}
            directory={directory}
            action={collection.action}
            labels={{
              search: directory === "attorneys" ? labels.searchName : labels.searchTopic,
              category: labels.category,
              allCategories: labels.allCategories,
              result: labels.result,
              results: labels.results,
              empty: labels.empty,
              pages: labels.pages,
              page: labels.page,
              badge: directory === "case-studies" ? ui.cards.illustrative : undefined,
            }}
            pageSize={isBlog || directory === "case-studies" ? 3 : undefined}
          />
        </Container>
      </section>
      {isPractice && (
        <>
          <LegalProcessSection />
          <FAQSection />
        </>
      )}
      {(isPractice || directory === "attorneys") && <ConsultationSection />}
    </>
  );
}
