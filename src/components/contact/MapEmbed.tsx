"use client";

import { MapPin, Navigation } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { buttonClass } from "../ui";

// Mapa Google laduje sie dopiero po kliknieciu - szybsza strona i brak cookies Google bez zgody.
export function MapEmbed({ className }: { className?: string }) {
  const [active, setActive] = useState(false);

  return (
    <div className={cn("relative flex min-h-88 flex-col overflow-hidden rounded-3xl border border-line bg-tint", className)}>
      {active ? (
        <iframe
          src={site.maps.embed}
          title={`Mapa dojazdu: ${site.name}, ${site.address.street}, ${site.address.city}`}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        // Zaslepka jest w przeplywie dokumentu, wiec pole rosnie razem z trescia (waskie ekrany).
        <div className="relative flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
          <MapBackdrop />
          <span className="relative grid size-16 place-items-center rounded-full bg-accent text-white shadow-lift ring-8 ring-white/70">
            <MapPin className="size-7" aria-hidden="true" />
          </span>
          <div className="relative rounded-2xl bg-white/85 px-5 py-3 backdrop-blur">
            <p className="font-display text-lg font-bold text-navy">{site.name}</p>
            <p className="text-muted">
              {site.address.street}, {site.address.postalCode} {site.address.city}
            </p>
          </div>
          <div className="relative flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => setActive(true)} className={buttonClass("brand")}>
              Pokaż mapę
            </button>
            <a href={site.maps.directions} target="_blank" rel="noopener noreferrer" className={buttonClass("outline")}>
              <Navigation className="size-4" aria-hidden="true" />
              Wyznacz trasę
              <span className="sr-only"> (Google Maps, nowa karta)</span>
            </a>
          </div>
          <p className="relative max-w-xs text-xs leading-relaxed text-muted">
            Mapa zostanie załadowana z serwisu Google Maps dopiero po kliknięciu „Pokaż mapę”.
          </p>
        </div>
      )}
    </div>
  );
}

function MapBackdrop() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="400" height="300" fill="#e7f3fa" />
      <g fill="#d5eaf5">
        <rect x="18" y="20" width="70" height="44" rx="6" />
        <rect x="190" y="18" width="88" height="52" rx="6" />
        <rect x="300" y="84" width="80" height="48" rx="6" />
        <rect x="24" y="112" width="84" height="56" rx="6" />
        <rect x="196" y="236" width="70" height="46" rx="6" />
        <rect x="318" y="226" width="66" height="54" rx="6" />
      </g>
      <g stroke="#ffffff" fill="none" strokeLinecap="round">
        <path d="M-10 196 C 90 176, 170 222, 410 140" strokeWidth="14" />
        <path d="M150 -10 L 176 310" strokeWidth="9" />
        <path d="M-10 86 L 410 64" strokeWidth="5" />
        <path d="M296 -10 L 270 310" strokeWidth="5" />
        <path d="M-10 268 L 410 252" strokeWidth="5" />
      </g>
      <path d="M-10 196 C 90 176, 170 222, 410 140" stroke="#bcdbea" strokeWidth="2" strokeDasharray="6 8" fill="none" />
    </svg>
  );
}
