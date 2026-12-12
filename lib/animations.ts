import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Subtle scroll-linked image parallax. Entrance reveals use Framer Motion. */
export function revealPage() {
  gsap.registerPlugin(ScrollTrigger);
  return gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-parallax] .photo img").forEach((image) => {
      gsap.fromTo(
        image,
        { yPercent: -5, scale: 1.12 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: image.parentElement,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
  });
}
