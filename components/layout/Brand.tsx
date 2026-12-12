import Image from "next/image";
import Link from "next/link";
import { common as brand } from "@/data/template-app.json";

/** Light logo for navy surfaces; dark logo for light surfaces. */
export function Brand({
  variant = "light",
  preload = false,
}: {
  variant?: "light" | "dark";
  preload?: boolean;
}) {
  return (
    <Link href="/" className="brand" aria-label={`${brand.name} — home`}>
      <Image
        className="brand-mark"
        src={variant === "light" ? brand.logo.src : brand.logo.dark}
        alt={brand.logo.alt}
        width={897}
        height={220}
        preload={preload}
        sizes="240px"
      />
    </Link>
  );
}
