"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

export function AnimatedCounter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(value);

  useEffect(() => {
    if (!visible || reducedMotion) return;
    const animation = animate(0, value, {
      duration: 0.8,
      onUpdate: (current) => setCount(Math.round(current)),
    });
    return () => animation.stop();
  }, [value, visible, reducedMotion]);

  return (
    <span ref={ref} aria-label={`${value} ${label}`}>
      <span aria-hidden="true">{count}</span> {label}
    </span>
  );
}
