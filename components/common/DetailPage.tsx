import { ui } from "@/data/template-app.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Mail, Share2 } from "lucide-react";
import { Container } from "./Container";
import { EntryCard } from "./EntryCard";
import { InnerPageBanner } from "./InnerPageBanner";
import { Photo } from "./Photo";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { TableOfContents, TextSections } from "./TextSections";
import { AttorneyCard } from "@/components/attorneys/AttorneyCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { PracticeDetails } from "@/components/practice-areas/PracticeDetails";
import { detailFor, directories, type Directory } from "@/lib/content";
import { isPublic, siteUrl } from "@/lib/seo";

export function DetailPage({ directory, slug }: { directory: Directory; slug: string }) {
  const result = detailFor(directory, slug);
  if (!result) notFound();

  const { entry, detail } = result;
  const { collection } = directories[directory];
  const parent = { href: `/${directory}`, label: collection.title };
  const related = collection.items.filter((item) => item.slug !== slug).slice(0, 3);
  const practice = entry.practice
    ? directories["practice-areas"].collection.items.find(({ slug }) => slug === entry.practice)
    : undefined;
  const isBlog = directory === "blog";
  const isAttorney = directory === "attorneys";
  const articleUrl = new URL(`/blog/${slug}`, siteUrl).href;
  const labels = ui.detail;
  const relatedTitle = isBlog
    ? labels.relatedArticles
    : isAttorney
      ? labels.relatedAttorneys
      : labels.relatedCases;

  if (directory === "practice-areas") {
    return (
      <>
        <InnerPageBanner page={entry} parent={parent} eyebrow={entry.category} />
        <PracticeDetails entry={entry} detail={detail} />
      </>
    );
  }

  return (
    <>
      <InnerPageBanner
        page={entry}
        parent={parent}
        eyebrow={isAttorney ? `${entry.role} · ${entry.category}` : entry.category}
      />
      {isBlog && isPublic && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              headline: entry.title,
              description: entry.description,
              image: new URL(entry.image.src, siteUrl).href,
              datePublished: entry.date,
              author: { "@type": "Organization", name: entry.author },
              mainEntityOfPage: articleUrl,
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <section className="section">
        <Container className={`detail-layout ${isAttorney ? "attorney-detail" : ""}`}>
          {isAttorney && (
            <Reveal direction="clip" duration={1.2} as="aside" className="profile-aside">
              <Photo
                image={entry.image}
                className="profile-photo"
                sizes="(max-width: 900px) 92vw, 34vw"
              />
              <div className="profile-card">
                <p className="eyebrow">{entry.role}</p>
                <h2>{entry.title}</h2>
                <p>{entry.category}</p>
                {practice && (
                  <Link className="text-link" href={`/practice-areas/${practice.slug}`}>
                    {practice.title} <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </Reveal>
          )}
          <Reveal as="article" className="detail-main">
            {isBlog && (
              <p className="article-byline">
                <span>{entry.author}</span>
                <time dateTime={entry.date}>{entry.date}</time>
                <span>{entry.readingTime}</span>
              </p>
            )}
            {detail.notice && <p className="form-notice">{detail.notice}</p>}
            {!isAttorney && (
              <Photo
                image={entry.image}
                className="detail-photo"
                sizes="(max-width: 900px) 92vw, 60vw"
              />
            )}
            <TextSections sections={detail.sections} />
            {practice && !isAttorney && (
              <section>
                <h2>{labels.practiceArea}</h2>
                <Link className="text-link" href={`/practice-areas/${practice.slug}`}>
                  {practice.title} <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </section>
            )}
            {isBlog && (
              <div className="share-links">
                <span>{labels.share}</span>
                <a
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                >
                  <Share2 size={15} aria-hidden="true" /> {labels.shareLinkedIn}
                </a>
                <a
                  className="text-link"
                  href={`mailto:?subject=${encodeURIComponent(entry.title)}&body=${encodeURIComponent(articleUrl)}`}
                >
                  <Mail size={15} aria-hidden="true" /> {labels.shareEmail}
                </a>
              </div>
            )}
          </Reveal>
          {!isAttorney && (
            <aside className="sticky-aside">
              <TableOfContents sections={detail.sections} title={labels.onThisPage} />
            </aside>
          )}
        </Container>
      </section>
      <section className="section section-alt">
        <Container>
          <Reveal as="header" className="section-header">
            <p className="eyebrow">{collection.eyebrow}</p>
            <h2>{relatedTitle}</h2>
          </Reveal>
          <RevealGroup className={isAttorney ? "attorney-grid" : "card-grid"}>
            {related.map((item) => (
              <RevealItem key={item.slug}>
                {isAttorney ? (
                  <AttorneyCard entry={item} action={collection.action} />
                ) : (
                  <EntryCard
                    entry={item}
                    base={directory}
                    action={collection.action}
                    badge={directory === "case-studies" ? ui.cards.illustrative : undefined}
                  />
                )}
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>
      {isAttorney && (
        <section className="section">
          <Container className="narrow form-section">
            <Reveal as="header" className="section-header is-center">
              <h2>{labels.enquiry}</h2>
              <p className="section-description">{labels.enquiryText}</p>
            </Reveal>
            <ContactForm />
          </Container>
        </section>
      )}
    </>
  );
}
