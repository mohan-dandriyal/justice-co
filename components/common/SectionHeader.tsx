import { Reveal } from "./Reveal";

export function SectionHeader({
  title,
  eyebrow,
  description,
  align = "left",
  as: Heading = "h2",
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <Reveal as="header" className={`section-header ${align === "center" ? "is-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {description && <p className="section-description">{description}</p>}
    </Reveal>
  );
}
