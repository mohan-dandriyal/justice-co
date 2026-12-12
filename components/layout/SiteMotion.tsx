"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function SiteMotion({ children }: { children: ReactNode }) {
  const path = usePathname();

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;

    function update() {
      dispose?.();
      const current = ++generation;
      if (media.matches) return;
      void import("@/lib/animations").then(({ revealPage }) => {
        if (current !== generation) return;
        const context = revealPage();
        const lenis = new Lenis({ autoRaf: true, anchors: true });
        dispose = () => {
          context.revert();
          lenis.destroy();
        };
      });
    }

    update();
    media.addEventListener("change", update);
    return () => {
      generation += 1;
      media.removeEventListener("change", update);
      dispose?.();
    };
  }, [path]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
