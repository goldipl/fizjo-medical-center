import { ArrowRight, ChevronDown, Flower2, Radio, Waves } from "lucide-react";
import Link from "next/link";
import { Blocks } from "@/components/content/Blocks";
import { ListFilter } from "@/components/content/ListFilter";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/page/CtaBanner";
import { PageHero } from "@/components/page/PageHero";
import { SideCta } from "@/components/page/SideCta";
import { Container, IconBadge } from "@/components/ui";
import { metaDescription, offerCategories, offerSections, pageMetadata } from "@/lib/content";
import { medicalPageJsonLd } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata("oferta", "/oferta/");

// Sekcje, ktore maja osobne, rozbudowane podstrony.
const dedicatedPages: Record<string, { href: string; label: string }> = {
  "fala-uderzeniowa": { href: "/falauderzeniowa/", label: "Więcej o terapii falą uderzeniową" },
};

const featured = [
  { icon: Waves, title: "Fala uderzeniowa", text: "Leczenie bólu i stanów zapalnych", href: "/falauderzeniowa/" },
  { icon: Radio, title: "TR-Therapy", text: "Terapia radiofalowa ukierunkowana", href: "/trtherapy/" },
  { icon: Flower2, title: "Zabiegi upiększające", text: "Twarz, masaże, modelowanie sylwetki", href: "/zabiegi-upiekszajace/" },
];

export default function OfferPage() {
  return (
    <>
      <PageHero
        eyebrow="Oferta"
        title="Fizjoterapia, fizykoterapia i masaż"
        lead="Pełny zakres zabiegów rehabilitacyjnych dla dzieci i dorosłych – z opisem działania, wskazań i przeciwwskazań. Rozwiń wybraną metodę lub wyszukaj dolegliwość."
        crumbs={[{ name: "Oferta", path: "/oferta/" }]}
      />

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
        <aside className="order-last space-y-6 lg:order-first">
          <nav aria-label="Spis zabiegów" className="hidden lg:block">
            {offerCategories.map((category) => (
              <div key={category.id} className="mb-6">
                <a href={`#${category.id}`} className="text-xs font-bold uppercase tracking-[0.14em] text-muted hover:text-brand">
                  {category.title}
                </a>
                <ul className="mt-2 border-l border-line">
                  {offerSections
                    .filter((s) => s.category === category.id)
                    .map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand"
                        >
                          {s.title}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </nav>
          <div className="lg:sticky lg:top-28">
            <SideCta>Nie wiesz, który zabieg wybrać? Konsultacja fizjoterapeutyczna dla dorosłych jest bezpłatna.</SideCta>
          </div>
        </aside>

        <div className="min-w-0">
          <ListFilter placeholder="Szukaj zabiegu lub dolegliwości, np. kręgosłup, obrzęk, bark…" emptyText="Brak wyników – spróbuj innego słowa lub zadzwoń do rejestracji." />

          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {featured.map(({ icon: Icon, title, text, href }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft"
                >
                  <IconBadge className="size-11">
                    <Icon className="size-5" />
                  </IconBadge>
                  <span className="min-w-0 leading-snug">
                    <span className="block font-semibold text-navy group-hover:text-brand">{title}</span>
                    <span className="block text-sm text-muted">{text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          {offerCategories.map((category) => (
            <section key={category.id} id={category.id} data-filter-group aria-labelledby={`${category.id}-tytul`} className="mt-14 scroll-mt-28">
              <h2 id={`${category.id}-tytul`} className="text-2xl font-extrabold text-navy sm:text-3xl">
                {category.title}
              </h2>
              <p className="mt-2 text-muted">{category.description}</p>
              <div className="mt-6 space-y-3">
                {offerSections
                  .filter((s) => s.category === category.id)
                  .map((section) => (
                    <details
                      key={section.id}
                      id={section.id}
                      data-filter-item
                      className="group scroll-mt-28 rounded-3xl border border-line bg-white transition-shadow open:shadow-soft"
                    >
                      {/* summary moze zawierac tylko naglowki i tresc frazowa - stad siatka zamiast opakowania */}
                      <summary className="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-x-4 p-5 sm:p-6">
                        <h3 className="col-start-1 font-display text-lg font-bold text-navy sm:text-xl">{section.title}</h3>
                        <span className="col-start-1 mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{section.summary}</span>
                        <span className="col-start-2 row-span-2 row-start-1 mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-tint text-brand transition group-hover:bg-brand group-hover:text-white">
                          <ChevronDown className="details-chevron size-5 transition-transform" aria-hidden="true" />
                          <span className="sr-only">Rozwiń opis</span>
                        </span>
                      </summary>
                      <div className="border-t border-line px-5 pb-6 pt-5 sm:px-6">
                        <Blocks blocks={section.blocks} videoTitle={section.title} />
                        {dedicatedPages[section.id] && (
                          <Link
                            href={dedicatedPages[section.id].href}
                            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline hover:underline-offset-4"
                          >
                            {dedicatedPages[section.id].label} <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        )}
                      </div>
                    </details>
                  ))}
              </div>
            </section>
          ))}

          <CtaBanner className="mt-16" />
        </div>
      </Container>

      <JsonLd
        data={[
          medicalPageJsonLd({ path: "/oferta/", name: "Oferta – fizjoterapia, fizykoterapia i masaż", description: metaDescription("oferta") }),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Zabiegi w Centrum Medycznym FizjoMedica",
            itemListElement: offerSections.map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: s.title,
              url: absoluteUrl(`/oferta/#${s.id}`),
            })),
          },
        ]}
      />
    </>
  );
}
