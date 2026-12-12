"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { useId, useState } from "react";
import { StarRating } from "./StarRating";
import type { Testimonial } from "@/types/testimonials";

/** Expanding card row: the first card starts open; hover, focus or tap opens another. */
export function TestimonialRow({
  items,
  ratingLabel,
}: {
  items: Testimonial[];
  ratingLabel: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <div className="testimonial-row">
      {items.map((item, index) => {
        const isActive = index === active;
        const panelId = `${id}-panel-${index}`;
        return (
          <div
            key={item.name}
            className={`testimonial-card ${isActive ? "is-active" : ""}`}
            onMouseEnter={() => setActive(index)}
          >
            <button
              type="button"
              className="testimonial-trigger"
              aria-expanded={isActive}
              aria-controls={panelId}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              tabIndex={isActive ? -1 : 0}
            >
              <span className="testimonial-thumb">
                <Image src={item.image.src} alt="" width={80} height={80} sizes="80px" />
              </span>
              <span className="testimonial-vertical">{item.name}</span>
            </button>
            <div className="testimonial-panel" id={panelId} hidden={!isActive}>
              {isActive && (
                <motion.figure
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="testimonial-head">
                    <StarRating rating={item.rating} label={ratingLabel} />
                    <Quote
                      size={34}
                      strokeWidth={1.2}
                      className="testimonial-quote-icon"
                      aria-hidden="true"
                    />
                  </div>
                  <blockquote>
                    <p>“{item.quote}”</p>
                  </blockquote>
                  <figcaption>
                    <span className="testimonial-avatar">
                      <Image
                        src={item.image.src}
                        alt={item.image.alt}
                        width={100}
                        height={100}
                        sizes="100px"
                      />
                    </span>
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                      <span className="testimonial-practice">{item.practice}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
