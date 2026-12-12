import { common as brand, practiceAreas as practice, ui } from "@/data/template-app.json";
import { Brand } from "./Brand";
import { HeaderNav } from "./HeaderNav";

export function Header() {
  return (
    <HeaderNav
      brand={<Brand preload />}
      data={{
        links: brand.links,
        resources: brand.resources,
        consultation: brand.consultation,
        labels: ui.header,
        practiceLinks: practice.items.map(({ title, slug }) => ({
          label: title,
          href: `/practice-areas/${slug}`,
        })),
      }}
    />
  );
}
