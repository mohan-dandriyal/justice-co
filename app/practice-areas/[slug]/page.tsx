import { notFound } from "next/navigation";
import { DetailPage } from "@/components/common/DetailPage";
import { detailFor, slugsFor } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const directory = "practice-areas";
type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return slugsFor(directory);
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const result = detailFor(directory, slug);
  if (!result) notFound();
  return pageMetadata(result.entry, `/${directory}/${slug}`);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <DetailPage directory={directory} slug={slug} />;
}
