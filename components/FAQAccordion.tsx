"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqItems, type FAQItem } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type FAQAccordionProps = {
  items?: FAQItem[];
};

export function FAQAccordion({ items = faqItems }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `faq-${index}`;
        const panelId = `faq-panel-${index}`;

        return (
          <article key={item.question} className="overflow-hidden rounded-lg border border-white/10 bg-panel/80 shadow-glow">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-black text-white transition hover:bg-white/[0.04]"
              >
                <span>{item.question}</span>
                <ChevronDown
                  className={cn("h-5 w-5 flex-none text-electric transition", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn("grid transition-all duration-300", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <p className="border-t border-white/10 px-5 py-5 text-sm leading-7 text-muted">{item.answer}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
