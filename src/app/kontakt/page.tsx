import { Accessibility, Building2, Bus, CircleParking, Footprints, Navigation } from "lucide-react";
import Image from "next/image";
import { ContactCards, OpeningHours } from "@/components/contact/ContactDetails";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { SocialButtons } from "@/components/social/SocialLinks";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { galleryImage, pageMetadata } from "@/lib/content";
import { ORG_ID } from "@/lib/seo";
import { absoluteUrl, site } from "@/lib/site";

export const metadata = pageMetadata("kontakt", "/kontakt/");

const access = [
  { icon: Bus, text: "Przystanki autobusowe kilkadziesiąt metrów od przychodni" },
  { icon: Footprints, text: "Przejście dla pieszych bezpośrednio przy lokalu" },
  { icon: CircleParking, text: "Duży parking przy budynku" },
  { icon: Accessibility, text: "Lokal przystosowany dla osób niepełnosprawnych" },
];

export default function ContactPage() {
  const building = galleryImage(2);
  return (
    <>
      <PageHero
        eyebrow="Kontakt"
        title="Kontakt i dojazd"
        lead="Zapraszamy od poniedziałku do piątku w godzinach 7:00–18:00. Wizytę najszybciej umówisz telefonicznie – rejestracja pomoże dobrać termin i specjalistę."
        crumbs={[{ name: "Kontakt", path: "/kontakt/" }]}
      />

      <Container className="grid gap-6 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <h2 className="sr-only">Dane kontaktowe</h2>
          <ContactCards />
          <OpeningHours />
          <div className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-brand" aria-hidden="true">
              <Building2 className="size-5" />
            </span>
            <address className="not-italic leading-relaxed">
              <span className="block font-semibold text-navy">{site.legalName}</span>
              {site.address.street}
              <br />
              {site.address.postalCode} {site.address.city}
            </address>
          </div>
        </div>
        <MapEmbed className="min-h-112" />
      </Container>

      <section aria-labelledby="dojazd-tytul" className="bg-paper py-16 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-4xl shadow-lift">
            <Image
              src={building.src}
              alt="Budynek Centrum Medycznego FizjoMedica – ul. Wierzbicka 90, Radom"
              width={640}
              height={430}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
          <div>
            <SectionHeading id="dojazd-tytul" eyebrow="Dojazd" title="Jak do nas trafić?" lead={`${site.address.street}, ${site.address.postalCode} ${site.address.city}`} />
            <ul className="mt-6 space-y-3">
              {access.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-4 rounded-2xl bg-white p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint text-brand" aria-hidden="true">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-medium text-navy">{text}</span>
                </li>
              ))}
            </ul>
            <ButtonLink href={site.maps.directions} external variant="brand" className="mt-6">
              <Navigation className="size-4" aria-hidden="true" /> Wyznacz trasę w Google Maps
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section aria-labelledby="social-tytul" className="py-16 sm:py-20">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <SectionHeading
            id="social-tytul"
            eyebrow="Social media"
            title="Obserwuj nas"
            lead="Aktualności z życia Centrum i informacje o ofercie publikujemy na Facebooku i Instagramie."
          />
          <SocialButtons className="sm:grid-cols-2" />
        </Container>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: absoluteUrl("/kontakt/"),
          name: "Kontakt i dojazd – Centrum Medyczne FizjoMedica",
          mainEntity: { "@id": ORG_ID },
        }}
      />
    </>
  );
}
