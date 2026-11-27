"use client";

import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const normalize = (s: string) =>
  s.toLocaleLowerCase("pl").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ł/g, "l");

// Filtruje elementy wyrenderowane po stronie serwera (bez duplikowania tresci w JS).
// Elementy oznacz atrybutem data-filter-item, a grupy - data-filter-group.
export function ListFilter({ placeholder, emptyText }: { placeholder: string; emptyText: string }) {
  const [query, setQuery] = useState("");
  const [empty, setEmpty] = useState(false);

  const apply = (value: string) => {
    setQuery(value);
    const q = normalize(value.trim());
    let visible = 0;
    document.querySelectorAll<HTMLElement>("[data-filter-item]").forEach((item) => {
      const match = !q || normalize(item.textContent ?? "").includes(q);
      item.hidden = !match;
      if (match) visible++;
    });
    document.querySelectorAll<HTMLElement>("[data-filter-group]").forEach((group) => {
      group.hidden = !group.querySelector("[data-filter-item]:not([hidden])");
    });
    setEmpty(visible === 0);
  };

  // Link z kotwica (np. /oferta/#krioterapia) od razu otwiera wlasciwa sekcje.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (el instanceof HTMLDetailsElement) {
        el.open = true;
        el.scrollIntoView({ block: "start" });
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);

  return (
    <div>
      <label className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-soft transition focus-within:border-brand">
        <Search className="size-5 shrink-0 text-brand" aria-hidden="true" />
        <span className="sr-only">{placeholder}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => apply(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-ink outline-none placeholder:text-muted"
        />
      </label>
      <p className="mt-3 text-sm text-muted" role="status">
        {empty ? emptyText : ""}
      </p>
    </div>
  );
}
