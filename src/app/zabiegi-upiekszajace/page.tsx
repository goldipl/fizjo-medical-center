import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CtaBanner } from "@/components/page/CtaBanner";
import { PageHero } from "@/components/page/PageHero";
import { Container } from "@/components/ui";
import { beauty, pageMetadata } from "@/lib/content";

export const metadata = pageMetadata("zabiegi-upiekszajace", "/zabiegi-upiekszajace/");

export default function BeautyPage() {
  return (
    <>
      <PageHero
        eyebrow="SPA w FizjoMedica"
        title="Zabiegi upiększające"
        lead={beauty.lead}
        crumbs={[{ name: "Zabiegi upiększające", path: "/zabiegi-upiekszajace/" }]}
      />
      <Container className="py-12 sm:py-16">
        <h2 className="sr-only">Kategorie zabiegów</h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {beauty.cards.map((card) => (
            <li key={card.href}>
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="relative block aspect-3/2 overflow-hidden bg-tint">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="scale-104 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </span>
                <span className="flex flex-1 flex-col p-6">
                  <span className="font-display text-2xl font-extrabold text-navy">{card.title}</span>
                  <span className="mt-2 block leading-relaxed text-muted">{card.description}</span>
                  <span className="mt-auto flex items-center gap-2 pt-5 font-semibold text-brand">
                    Zabiegi i ceny <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <CtaBanner
          className="mt-16"
          badge="Zabiegi upiększające"
          title="Zarezerwuj zabieg w naszym SPA"
          text="Zadzwoń do rejestracji – pomożemy wybrać zabieg i dogodny termin."
        />
      </Container>
    </>
  );
}
