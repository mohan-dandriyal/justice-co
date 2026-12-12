import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/common/Photo";
import { LegalIcon } from "@/components/common/LegalIcon";
import type { Entry } from "@/types/content";

export function PracticeAreaCard({
  entry,
  action,
  index,
}: {
  entry: Entry;
  action: string;
  index?: number;
}) {
  return (
    <article className="practice-card">
      <Link href={`/practice-areas/${entry.slug}`} className="practice-link">
        <Photo
          image={entry.image}
          className="practice-photo"
          sizes="(max-width: 560px) 92vw, (max-width: 1100px) 45vw, 24vw"
        />
        <span className="practice-shade" aria-hidden="true" />
        <span className="practice-top">
          {index !== undefined && (
            <span className="practice-number">{String(index + 1).padStart(2, "0")}</span>
          )}
          <span className="practice-icon">
            <LegalIcon name={entry.icon} />
          </span>
        </span>
        <div className="practice-body">
          <span className="practice-category">{entry.category}</span>
          <h3>{entry.title}</h3>
          <div className="practice-reveal">
            <span className="practice-description">{entry.description}</span>
            <span className="practice-more">
              {action}
              <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
