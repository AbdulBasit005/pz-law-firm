"use client";

import { useState } from "react";
import type { FaqItem } from "@/content/faq";
import { ChevronDownIcon } from "./Icons";

interface FaqAccordionProps {
  items: ReadonlyArray<FaqItem>;
  dir?: "ltr" | "rtl";
  lang?: "en" | "ur";
  defaultOpenIndex?: number | null;
}

export function FaqAccordion({
  items,
  dir = "ltr",
  lang = "en",
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

  return (
    <div
      dir={dir}
      lang={lang}
      className="glass-panel-strong divide-y divide-surface-200 overflow-hidden rounded-[1.75rem]"
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={index} className="px-5 py-1 sm:px-6">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 py-4 text-start text-lg font-semibold text-ink-900 transition-colors hover:text-accent-600"
              >
                <span>{item.question}</span>
                <ChevronDownIcon
                  className={`h-5 w-5 shrink-0 text-accent-500 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 text-sm leading-relaxed text-stone-700 sm:text-base"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
