import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-xl overflow-hidden transition-colors border",
              isOpen
                ? "border-[#A3E635]/45 bg-[#0F271B]"
                : "border-[#A3E635]/15 bg-[#0C1F15] hover:border-[#A3E635]/30",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors"
            >
              <span className="font-display font-bold text-[#F2FBF5] sm:text-lg">{item.q}</span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-lg border transition-all",
                  isOpen
                    ? "border-[#A3E635]/50 bg-[#A3E635]/15 text-[#A3E635]"
                    : "border-[#A3E635]/20 bg-[#05110B]/50 text-[#9BB8A8]",
                )}
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#A3E635]/15 px-5 py-4 text-sm sm:text-base text-[#9BB8A8] leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
