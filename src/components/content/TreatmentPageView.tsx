import { ClipboardList, Clock } from "lucide-react";
import Link from "next/link";
import type { Treatment, TreatmentPage } from "@/lib/content";
import { cn, formatPrice } from "@/lib/utils";
import { PageHero } from "../page/PageHero";
import { SideCta } from "../page/SideCta";
import { Container } from "../ui";
import { Blocks } from "./Blocks";
import { Gallery } from "./Gallery";
import { VideoEmbed } from "./VideoEmbed";

const menu = [
  { label: "Twarz", href: "/twarz/" },
  { label: "Masaże relaksacyjne", href: "/masaze-relaksacyjne/" },
  { label: "Modelowanie sylwetki", href: "/modelowanie-sylwetki/" },
];

const anchor = (i: number) => `zabieg-${i + 1}`;

export function TreatmentPageView({ page, current, title, lead }: { page: TreatmentPage; current: string; title: string; lead: string }) {
  const crumbLabel = menu.find((m) => m.href === current)?.label ?? title;
  return (
    <>
      <PageHero
        eyebrow="Zabiegi upiększające"
        title={title}
        lead={lead}
        crumbs={[
          { name: "Zabiegi upiększające", path: "/zabiegi-upiekszajace/" },
          { name: crumbLabel, path: current },
        ]}
      >
        <nav aria-label="Kategorie zabiegów upiększających" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {menu.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === current ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                    item.href === current ? "bg-white text-navy" : "border border-white/25 text-white hover:border-white hover:bg-white/10",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
        <div className="min-w-0">
          <section aria-labelledby="cennik-zabiegow" className="overflow-hidden rounded-3xl border border-line bg-white">
            <h2 id="cennik-zabiegow" className="flex items-center gap-2 border-b border-line bg-paper px-5 py-4 font-display text-lg font-bold text-navy">
              <ClipboardList className="size-5 text-brand" aria-hidden="true" /> Zabiegi i ceny
            </h2>
            <ul className="divide-y divide-line">
              {page.treatments.map((t, i) => (
                <li key={t.title} className="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                  <a href={`#${anchor(i)}`} className="font-semibold text-brand hover:underline hover:underline-offset-4">
                    {t.title}
                  </a>
                  <PriceList prices={t.prices} />
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-14 space-y-14">
            {page.treatments.map((t, i) => (
              <article key={t.title} id={anchor(i)} className="scroll-mt-28 border-t border-line pt-10 first:border-0 first:pt-0">
                <h2 className="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">{t.title}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {t.prices.map((p, k) => (
                    <li key={k} className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1.5 text-sm text-navy">
                      <Clock className="size-3.5 text-brand" aria-hidden="true" />
                      {p.group && <span className="font-medium">{p.group}:</span>}
                      {p.label} – <b>{formatPrice(p.price)}</b>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <Blocks blocks={t.blocks} videoTitle={t.title} />
                </div>
                {t.video && (
                  <div className="mt-8 max-w-2xl">
                    <VideoEmbed provider="youtube" id={t.video} title={t.title} />
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <SideCta title="Zarezerwuj zabieg">Zadzwoń do rejestracji – pomożemy wybrać zabieg i dogodny termin.</SideCta>
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-muted">Zdjęcia</p>
            <Gallery images={page.images} columns="lg:grid-cols-2" sizes="(min-width: 1024px) 160px, 50vw" />
          </div>
        </aside>
      </Container>
    </>
  );
}

function PriceList({ prices }: { prices: Treatment["prices"] }) {
  return (
    <ul className="space-y-1 text-sm sm:text-right">
      {prices.map((p, i) => (
        <li key={i}>
          {p.group && p.group !== prices[i - 1]?.group && <span className="mt-2 block font-semibold text-navy first:mt-0">{p.group}</span>}
          <span className="text-muted">{p.label}</span> – <b className="text-navy">{formatPrice(p.price)}</b>
        </li>
      ))}
    </ul>
  );
}
