import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/common/Photo";
import type { Entry } from "@/types/content";

export function AttorneyCard({ entry, action }: { entry: Entry; action: string }) {
  return (
    <article className="attorney-card">
      <Link href={`/attorneys/${entry.slug}`} className="attorney-link">
        <div className="attorney-photo-wrap">
          <Photo
            image={entry.image}
            className="attorney-photo"
            sizes="(max-width: 600px) 90vw, (max-width: 960px) 45vw, 25vw"
          />
          <span className="attorney-demo">{entry.description}</span>
          <span className="attorney-cta">
            {action}
            <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
        <div className="attorney-copy">
          <p className="attorney-role">{entry.role}</p>
          <h3>{entry.title}</h3>
          <p className="attorney-specialization">{entry.category}</p>
        </div>
      </Link>
    </article>
  );
}
