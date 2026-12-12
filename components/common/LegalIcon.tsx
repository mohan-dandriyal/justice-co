import { createElement } from "react";
import { iconFor } from "@/lib/icons";

/** Renders a Lucide icon from its JSON name (e.g. "scale", "gavel"). */
export function LegalIcon({
  name,
  size = 22,
  strokeWidth = 1.4,
}: {
  name?: string;
  size?: number;
  strokeWidth?: number;
}) {
  return createElement(iconFor(name), { size, strokeWidth, "aria-hidden": true });
}
