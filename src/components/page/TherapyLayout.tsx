import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Blocks } from "../content/Blocks";
import { JsonLd } from "../JsonLd";
import { Container } from "../ui";
import type { Block } from "@/lib/content";
import { medicalPageJsonLd } from "@/lib/seo";
import { CtaBanner } from "./CtaBanner";
import { PageHero } from "./PageHero";
import { SideCta } from "./SideCta";

type Price = { label: string; price: string | undefined; href?: string };

// Wspolny uklad podstron terapii (fala uderzeniowa, TR-Therapy).
export function TherapyLayout({
  path,
  crumb,
  title,
  lead,
  therapy,
  description,
  blocks,
  prices,
  related,
}: {
  path: string;
  crumb: string;
  title: ReactNode;
  lead: ReactNode;
  therapy: string;
  description: string;
  blocks: Block[];
  prices: Price[];
  related: { label: string; href: string }[];
}) {
  const knownPrices = prices.filter((p): p is Price & { price: string } => Boolean(p.price));
  return (
    <>
      <PageHero
        eyebrow="Nowoczesne terapie"
        title={title}
        lead={lead}
        crumbs={[
          { name: "Oferta", path: "/oferta/" },
          { name: crumb, path },
        ]}
      />
      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <article className="min-w-0" aria-labelledby="opis-terapii">
          {/* H2 porzadkuje hierarchie: tresci z JSON zaczynaja sie od naglowkow h3 */}
          <h2 id="opis-terapii" className="mb-6 text-2xl font-extrabold text-navy sm:text-3xl">
            Opis terapii
          </h2>
          <Blocks blocks={blocks} videoTitle={crumb} />
        </article>
        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {knownPrices.length > 0 && (
            <div className="rounded-3xl border border-line bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Cena</p>
              <ul className="mt-3 divide-y divide-line">
                {knownPrices.map((p) => (
                  <li key={p.label} className="flex items-baseline justify-between gap-4 py-2.5">
                    {p.href ? (
                      <Link href={p.href} className="text-ink underline decoration-line underline-offset-4 hover:text-brand">
                        {p.label}
                      </Link>
                    ) : (
                      <span className="text-ink">{p.label}</span>
                    )}
                    <b className="shrink-0 whitespace-nowrap text-navy">{p.price}</b>
                  </li>
                ))}
              </ul>
              <Link href="/cennik/" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                Pełny cennik <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}
          <SideCta>Zadzwoń, aby umówić zabieg lub zapytać, czy terapia jest wskazana w Twoim przypadku.</SideCta>
          <nav aria-label="Zobacz także" className="rounded-3xl bg-paper p-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Zobacz także</p>
            <ul className="mt-3 space-y-2">
              {related.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group flex items-center justify-between gap-3 font-semibold text-navy hover:text-brand">
                    {link.label}
                    <ArrowRight className="size-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </Container>
      <Container className="pb-16 sm:pb-20">
        <CtaBanner />
      </Container>
      <JsonLd data={medicalPageJsonLd({ path, name: crumb, description, therapy })} />
    </>
  );
}
