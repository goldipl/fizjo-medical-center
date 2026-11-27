import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd, type Crumb } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { JsonLd } from "../JsonLd";
import { Container, Eyebrow, Rings } from "../ui";

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Ścieżka nawigacji">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
        {items.map((item, i) => (
          <li key={item.path} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="size-3.5 text-white/35" aria-hidden="true" />}
            {i < items.length - 1 ? (
              <Link href={item.path} className="transition hover:text-white hover:underline hover:underline-offset-4">
                {item.name}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-white">
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Naglowek podstrony na granatowym tle (jak slider na SG): okruszki (z danymi strukturalnymi), tytul H1 i lead.
// Elementy przekazywane w children/aside musza byc przygotowane na ciemne tlo.
export function PageHero({
  title,
  lead,
  eyebrow,
  crumbs,
  aside,
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: ReactNode;
  crumbs: Crumb[];
  aside?: ReactNode;
  children?: ReactNode;
}) {
  const items = [{ name: "Strona główna", path: "/" }, ...crumbs];
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-white">
      <Rings className="-right-40 -top-56 -z-10 size-152 text-sky/40" />
      <Container className="py-9 sm:py-12 lg:py-14">
        <Breadcrumbs items={items} />
        <div className={cn("mt-7", aside ? "grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end" : undefined)}>
          <div className="max-w-3xl">
            {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">{title}</h1>
            {lead && <p className="mt-5 text-lg leading-relaxed text-white/75">{lead}</p>}
            {children}
          </div>
          {aside}
        </div>
      </Container>
      <JsonLd data={breadcrumbJsonLd(items)} />
    </section>
  );
}
