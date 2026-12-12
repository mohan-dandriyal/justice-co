"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

const variants: Record<string, Variants> = {
  up: { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0 } },
  down: { hidden: { opacity: 0, y: -24 }, visible: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -48 }, visible: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 48 }, visible: { opacity: 1, x: 0 } },
  fade: { hidden: { opacity: 0 }, visible: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.94 }, visible: { opacity: 1, scale: 1 } },
  clip: {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.4 },
    visible: { clipPath: "inset(0 0 0% 0)", opacity: 1 },
  },
  clipLeft: {
    hidden: { clipPath: "inset(0 100% 0 0)", opacity: 0.4 },
    visible: { clipPath: "inset(0 0% 0 0)", opacity: 1 },
  },
};

type Direction = keyof typeof variants;
type Tag = "div" | "li" | "article" | "header" | "section" | "aside" | "figure";

/** Scroll-triggered entrance animation. Children stay server-rendered. */
export function Reveal({
  children,
  as = "div",
  direction = "up",
  delay = 0,
  duration = 0.9,
  className,
  amount = 0.2,
}: {
  children: ReactNode;
  as?: Tag;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  amount?: number;
}) {
  const Component = motion[as];
  // A fully clipped element never reports as intersecting, so observe an
  // unclipped wrapper and let the clip animation run on an inner layer.
  if (direction.startsWith("clip")) {
    return (
      <Component
        className={className}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount }}
      >
        <motion.div
          className="reveal-clip"
          variants={variants[direction]}
          transition={{ duration, delay, ease }}
        >
          {children}
        </motion.div>
      </Component>
    );
  }
  return (
    <Component
      className={className}
      variants={variants[direction]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease }}
    >
      {children}
    </Component>
  );
}

/** Parent that staggers its RevealItem children as it scrolls into view. */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.1,
  amount = 0.12,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  stagger?: number;
  amount?: number;
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Component>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  direction?: Direction;
}) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={variants[direction]}
      transition={{ duration: 0.8, ease }}
    >
      {children}
    </Component>
  );
}
