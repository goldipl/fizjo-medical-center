"use client";

import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Img } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Gallery({
  images,
  columns = "sm:grid-cols-2 lg:grid-cols-3",
  uncropped = false,
  sizes = "(min-width: 1024px) 33vw, 50vw",
}: {
  images: Img[];
  columns?: string;
  // Dla grafik z tekstem (np. strony broszur): pokazuje caly obraz zamiast kadru 3:2.
  uncropped?: boolean;
  sizes?: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const step = useCallback(
    (delta: number) => setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (index === null) dialog.current?.close();
    else if (!dialog.current?.open) dialog.current?.showModal();
  }, [index]);

  const current = index === null ? null : images[index];

  return (
    <>
      <ul className={cn("grid select-none grid-cols-2 gap-2 sm:gap-3", columns)}>
        {images.map((image, i) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Powiększ zdjęcie: ${image.alt}`}
              className={cn(
                "group relative block w-full cursor-pointer overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-lift focus-visible:shadow-lift",
                uncropped ? "border border-line bg-white" : "aspect-3/2 bg-tint",
              )}
            >
              {uncropped ? (
                <Image src={image.src} alt={image.alt} width={960} height={1300} sizes="(min-width: 640px) 50vw, 100vw" className="h-auto w-full" />
              ) : (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-106 motion-safe:group-focus-visible:scale-106"
                />
              )}
              {/* Przyciemnienie + ikona lupy na srodku: jasny sygnal "kliknij, aby powiekszyc" */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid place-items-center bg-navy/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                <span className="grid size-12 scale-75 place-items-center rounded-full bg-white text-navy shadow-lift transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100">
                  <ZoomIn className="size-5" />
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        aria-label="Podgląd zdjęcia"
        className="fixed inset-0 m-0 size-full max-h-none max-w-none select-none bg-transparent backdrop:bg-navy/92 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div className="flex h-dvh w-full flex-col items-center justify-center gap-4 p-4" onClick={(e) => e.target === e.currentTarget && setIndex(null)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={current.src} alt={current.alt} className="max-h-[80dvh] max-w-full rounded-xl object-contain shadow-lift" />
            <p className="max-w-2xl text-center text-sm text-white/85">
              <span className="font-semibold text-white">
                {(index ?? 0) + 1} / {images.length}
              </span>
              <span className="mx-2 text-white/40">·</span>
              {current.alt}
            </p>
            <button
              type="button"
              onClick={() => setIndex(null)}
              aria-label="Zamknij podgląd"
              className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  aria-label="Poprzednie zdjęcie"
                  className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  aria-label="Następne zdjęcie"
                  className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
