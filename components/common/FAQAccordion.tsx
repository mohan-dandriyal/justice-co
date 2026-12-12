"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useId, useState } from "react";
import type { Question } from "@/types/content";

export function FAQAccordion({
  items,
  defaultOpen = 0,
}: {
  items: Question[];
  defaultOpen?: number;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <div className="accordion">
      {items.map(({ question, answer }, index) => {
        const isOpen = open === index;
        return (
          <div key={question} className={`accordion-item ${isOpen ? "is-open" : ""}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q-${index}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a-${index}`}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="accordion-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="accordion-question">{question}</span>
                <span className="accordion-icon" aria-hidden="true">
                  <Plus size={18} strokeWidth={1.6} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-a-${index}`}
                  role="region"
                  aria-labelledby={`${id}-q-${index}`}
                  className="accordion-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p>{answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
