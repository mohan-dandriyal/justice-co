import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Photo } from "./Photo";
import type { Entry } from "@/types/content";

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function EntryCard({
  entry,
  base,
  action,
  badge,
  portrait = false,
}: {
  entry: Entry;
  base: string;
  action: string;
  badge?: string;
  portrait?: boolean;
}) {
  return (
    <article className={`entry-card ${portrait ? "portrait-card" : ""}`}>
      <Link href={`/${base}/${entry.slug}`} className="entry-link">
        <div className="entry-media">
          <Photo
            image={entry.image}
            sizes="(max-width: 620px) 92vw, (max-width: 980px) 46vw, 30vw"
          />
          <span className="entry-category">{entry.role ?? entry.category}</span>
          {badge && <span className="entry-badge">{badge}</span>}
        </div>
        <div className="entry-copy">
          {entry.date && (
            <p className="entry-meta">
              <time dateTime={entry.date}>{formatDate(entry.date)}</time>
              {entry.readingTime && <span>{entry.readingTime}</span>}
            </p>
          )}
          <h3>{entry.title}</h3>
          <p>{entry.role ? `${entry.category} · ${entry.description}` : entry.description}</p>
          <span className="text-link">
            {action} <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
