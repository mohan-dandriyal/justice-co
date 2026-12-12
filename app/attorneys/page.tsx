import { DirectoryPage } from "@/components/common/DirectoryPage";
import { directories } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const directory = "attorneys";

export const metadata = pageMetadata(directories[directory].collection, "/attorneys");

export default function Page() {
  return <DirectoryPage directory={directory} />;
}
