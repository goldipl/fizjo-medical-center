import { ArrowUpRight, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { galleryGroupOf, galleryImage, galleryImages } from "@/lib/content";
import { cn, plural } from "@/lib/utils";
import { ButtonLink, Container, SectionHeading } from "../ui";

const tiles = [
  { n: 8, className: "col-span-2 row-span-2" },
  { n: 14, className: "" },
  { n: 26, className: "" },
  { n: 18, className: "" },
  { n: 35, className: "" },
];

// Na urzadzeniach z kursorem podpis pojawia sie dopiero po najechaniu / fokusie;
// na dotykowych (bez hover) jest widoczny caly czas, zeby bylo wiadomo, dokad prowadzi kafelek.
const revealOnHover =
  "transition duration-500 ease-out [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100";

export function GalleryPreview() {
  return (
    <section aria-labelledby="galeria-heading" className="bg-paper py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            id="galeria-heading"
            eyebrow="Galeria"
            title="Zobacz, jak u nas jest"
            lead="Nowy, wyremontowany lokal: recepcja i poczekalnia, sala kinezyterapii, gabinety fizykoterapii, hydroterapia oraz gabinety masażu i SPA."
            className="max-w-3xl"
          />
          <ButtonLink href="/zdjecia/" variant="outline">
            <Images className="size-4" aria-hidden="true" /> Wszystkie zdjęcia ({galleryImages.length})
          </ButtonLink>
        </div>
        <ul className="mt-10 grid auto-rows-36 grid-cols-2 gap-3 sm:auto-rows-48 md:grid-cols-4 lg:auto-rows-52">
          {tiles.map(({ n, className }, i) => {
            const image = galleryImage(n);
            const group = galleryGroupOf(image);
            const count = group.images.length;
            const large = i === 0;
            return (
              <li key={n} className={cn("relative", className)}>
                <Link
                  href={`/zdjecia/#${group.slug}`}
                  className="group relative block size-full overflow-hidden rounded-3xl bg-tint outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
                  />
                  <span
                    className={cn("absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-navy/85 via-navy/30 to-transparent", revealOnHover)}
                    aria-hidden="true"
                  />
                  <span
                    className={cn(
                      "absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 text-white [@media(hover:hover)]:translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0",
                      large ? "p-5 sm:p-6" : "p-3.5 sm:p-4",
                      revealOnHover,
                    )}
                  >
                    <span className="min-w-0">
                      <span className={cn("block font-semibold leading-tight", large ? "text-lg sm:text-xl" : "text-sm sm:text-base")}>
                        {group.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-white/75 sm:text-sm">
                        {count} {plural(count, "zdjęcie", "zdjęcia", "zdjęć")}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "shrink-0 place-items-center rounded-full bg-white text-navy",
                        large ? "grid size-11" : "hidden size-9 sm:grid",
                      )}
                      aria-hidden="true"
                    >
                      <ArrowUpRight className={large ? "size-5" : "size-4"} />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
