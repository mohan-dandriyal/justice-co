import { DirectoryPage } from "@/components/common/DirectoryPage";
import { directories } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const directory = "case-studies";

export const metadata = pageMetadata(directories[directory].collection, "/case-studies");

export default function Page() {
  return <DirectoryPage directory={directory} />;
}
