import { ArrowRight, BadgeCheck, FileText } from "lucide-react";
import Link from "next/link";
import { ListFilter } from "@/components/content/ListFilter";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { SideCta } from "@/components/page/SideCta";
import { Container } from "@/components/ui";
import { documentationFees, pageMetadata, priceCategories } from "@/lib/content";
import { priceCatalogJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata("cennik", "/cennik/");

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Cennik"
        title="Cennik zabiegów"
        lead="Ceny usług świadczonych odpłatnie. Świadczenia realizowane w ramach umowy z NFZ są dla pacjentów bezpłatne – wymagane jest skierowanie."
        crumbs={[{ name: "Cennik", path: "/cennik/" }]}
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
        <aside className="order-last space-y-6 lg:order-first lg:sticky lg:top-28 lg:self-start">
          <nav aria-label="Kategorie cennika" className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Kategorie</p>
            <ul className="mt-2 border-l border-line">
              {priceCategories.map((category) => (
                <li key={category.id}>
                  <a
                    href={`#${category.id}`}
                    className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="#dokumentacja" className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand">
                  Dokumentacja medyczna
                </a>
              </li>
            </ul>
          </nav>
          <SideCta>Masz pytania o zabieg lub cenę? Zadzwoń – chętnie pomożemy.</SideCta>
        </aside>

        <div className="min-w-0">
          <div className="mb-6 flex items-start gap-4 rounded-3xl border border-leaf/25 bg-leaf/7 p-5">
            <BadgeCheck className="mt-0.5 size-6 shrink-0 text-leaf-dark" aria-hidden="true" />
            <p className="text-ink">
              <strong className="text-navy">Konsultacja fizjoterapeutyczna osób dorosłych jest bezpłatna</strong> – obejmuje badanie i dobór
              zabiegów. Ceny zabiegów upiększających znajdziesz na stronach{" "}
              <Link href="/twarz/" className="font-semibold text-brand underline underline-offset-2">
                Twarz
              </Link>
              ,{" "}
              <Link href="/masaze-relaksacyjne/" className="font-semibold text-brand underline underline-offset-2">
                Masaże relaksacyjne
              </Link>{" "}
              i{" "}
              <Link href="/modelowanie-sylwetki/" className="font-semibold text-brand underline underline-offset-2">
                Modelowanie sylwetki
              </Link>
              .
            </p>
          </div>

          <ListFilter placeholder="Szukaj w cenniku, np. masaż, laser, blizna…" emptyText="Brak wyników – spróbuj innego słowa." />

          <div className="mt-6 space-y-10">
            {priceCategories.map((category) => (
              <section key={category.id} id={category.id} data-filter-group aria-labelledby={`${category.id}-tytul`} className="scroll-mt-28">
                <h2 id={`${category.id}-tytul`} className="text-xl font-extrabold text-navy sm:text-2xl">
                  {category.title}
                </h2>
                <ul className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      data-filter-item
                      className={cn("flex items-start justify-between gap-6 px-5 py-4", !item.price && "bg-paper")}
                    >
                      <div className="min-w-0">
                        <p className={item.price ? "text-ink" : "font-semibold text-navy"}>{item.name}</p>
                        {item.details.length > 0 && (
                          <ul className="mt-1 space-y-0.5 text-sm text-muted">
                            {item.details.map((detail) => (
                              <li key={detail}>{detail}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {item.price && (
                        <p
                          className={cn(
                            "shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold",
                            item.price === "bezpłatnie" ? "bg-leaf/12 text-leaf-dark" : "bg-tint text-navy",
                          )}
                        >
                          {item.price}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            ))}

            <section id="dokumentacja" data-filter-group aria-labelledby="dokumentacja-tytul" className="scroll-mt-28 rounded-3xl bg-paper p-6">
              <h2 id="dokumentacja-tytul" className="flex items-center gap-2 text-lg font-extrabold text-navy">
                <FileText className="size-5 text-brand" aria-hidden="true" /> {documentationFees.title}
              </h2>
              <ul className="mt-3 space-y-2">
                {documentationFees.items.map((fee) => (
                  <li key={fee} data-filter-item className="text-ink">
                    {fee}
                  </li>
                ))}
              </ul>
              <Link href="/dla-pacjenta/" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
                Informacje dla pacjenta <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </section>
          </div>
        </div>
      </Container>

      <JsonLd data={priceCatalogJsonLd(priceCategories)} />
    </>
  );
}
