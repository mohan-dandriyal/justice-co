import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LinkItem } from "@/types/content";

export function PrimaryButton({
  link,
  outline = false,
  className = "",
}: {
  link: LinkItem;
  outline?: boolean;
  className?: string;
}) {
  return (
    <Link className={`button ${outline ? "button-outline" : ""} ${className}`} href={link.href}>
      <span>{link.label}</span>
      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </Link>
  );
}
