"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

// Przewijana pozioma lista (natywne przewijanie + przyciski). Elementy listy przekazujemy jako <li>.
export function Carousel({ label, children, footer }: { label: string; children: ReactNode; footer?: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const scroll = (direction: 1 | -1) => {
    const el = list.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={list}
        aria-label={label}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
      >
        {children}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        {footer ?? <span />}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label="Przewiń w lewo"
            className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label="Przewiń w prawo"
            className="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
