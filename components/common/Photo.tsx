import Image from "next/image";
import type { Picture } from "@/types/content";

export function Photo({
  image,
  className = "",
  sizes = "(max-width: 680px) 100vw, 50vw",
  preload = false,
}: {
  image: Picture;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <div className={`photo ${className}`}>
      <Image src={image.src} alt={image.alt} fill quality={90} sizes={sizes} preload={preload} />
    </div>
  );
}
