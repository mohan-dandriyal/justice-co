import { DirectoryPage } from "@/components/common/DirectoryPage";
import { directories } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const directory = "practice-areas";

export const metadata = pageMetadata(directories[directory].collection, "/practice-areas");

export default function Page() {
  return <DirectoryPage directory={directory} />;
}
