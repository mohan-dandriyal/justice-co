import { DirectoryPage } from "@/components/common/DirectoryPage";
import { directories } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const directory = "blog";

export const metadata = pageMetadata(directories[directory].collection, "/blog");

export default function Page() {
  return <DirectoryPage directory={directory} />;
}
