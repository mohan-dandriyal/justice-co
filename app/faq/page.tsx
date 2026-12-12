import { faq as content, ui } from "@/data/template-app.json";
import { Container } from "@/components/common/Container";
import { FAQDirectory } from "@/components/common/FAQDirectory";
import { InnerPageBanner } from "@/components/common/InnerPageBanner";
import { ContactSection } from "@/components/home/ContactSection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(content, "/faq");

export default function FAQPage() {
  const labels = ui.directory;
  return (
    <>
      <InnerPageBanner page={content} eyebrow={content.eyebrow} />
      <section className="section">
        <Container className="narrow">
          <FAQDirectory
            items={content.items}
            labels={{
              search: labels.searchQuestions,
              category: labels.category,
              allCategories: labels.allCategories,
              question: labels.question,
              questions: labels.questions,
              empty: labels.emptyQuestions,
            }}
          />
        </Container>
      </section>
      <ContactSection />
    </>
  );
}
