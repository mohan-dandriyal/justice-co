import Link from "next/link";
import type { LinkItem } from "@/types/content";

export function Breadcrumb({ title, parent }: { title: string; parent?: LinkItem }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      {parent && (
        <>
          <Link href={parent.href}>{parent.label}</Link>
          <span aria-hidden="true">/</span>
        </>
      )}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
