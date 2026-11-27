<script setup lang="ts">
import { Accessibility, Building2, Bus, CircleParking, Footprints, Navigation } from "@lucide/vue";
import { galleryImage } from "#shared/content";
import { ORG_ID } from "#shared/seo";
import { absoluteUrl, site } from "#shared/site";

usePageSeo("kontakt", "/kontakt/");
useJsonLd("page", {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/kontakt/"),
  name: "Kontakt i dojazd – Centrum Medyczne FizjoMedica",
  mainEntity: { "@id": ORG_ID },
});

const access = [
  { icon: Bus, text: "Przystanki autobusowe kilkadziesiąt metrów od przychodni" },
  { icon: Footprints, text: "Przejście dla pieszych bezpośrednio przy lokalu" },
  { icon: CircleParking, text: "Duży parking przy budynku" },
  { icon: Accessibility, text: "Lokal przystosowany dla osób niepełnosprawnych" },
];

const building = galleryImage(2);
</script>

<template>
  <div>
    <PageHero
      eyebrow="Kontakt"
      title="Kontakt i dojazd"
      lead="Zapraszamy od poniedziałku do piątku w godzinach 7:00–18:00. Wizytę najszybciej umówisz telefonicznie – rejestracja pomoże dobrać termin i specjalistę."
      :crumbs="[{ name: 'Kontakt', path: '/kontakt/' }]"
    />

    <Container class="grid gap-6 py-12 sm:py-16 lg:grid-cols-[1fr_1.1fr]">
      <div class="space-y-4">
        <h2 class="sr-only">Dane kontaktowe</h2>
        <ContactCards />
        <OpeningHours />
        <div class="flex items-start gap-4 rounded-2xl border border-line bg-white p-5">
          <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-brand" aria-hidden="true">
            <Building2 class="size-5" />
          </span>
          <address class="not-italic leading-relaxed">
            <span class="block font-semibold text-navy">{{ site.legalName }}</span>
            {{ site.address.street }}
            <br>
            {{ site.address.postalCode }} {{ site.address.city }}
          </address>
        </div>
      </div>
      <MapEmbed class="min-h-112" />
    </Container>

    <section aria-labelledby="dojazd-tytul" class="bg-paper py-16 sm:py-20">
      <Container class="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div class="overflow-hidden rounded-4xl shadow-lift">
          <AppImage
            :src="building.src"
            alt="Budynek Centrum Medycznego FizjoMedica – ul. Wierzbicka 90, Radom"
            :width="640"
            :height="430"
            sizes="(min-width: 1024px) 560px, 100vw"
            class="aspect-4/3 w-full object-cover"
          />
        </div>
        <div>
          <SectionHeading
            id="dojazd-tytul"
            eyebrow="Dojazd"
            title="Jak do nas trafić?"
            :lead="`${site.address.street}, ${site.address.postalCode} ${site.address.city}`"
          />
          <ul class="mt-6 space-y-3">
            <li v-for="a in access" :key="a.text" class="flex items-center gap-4 rounded-2xl bg-white p-4">
              <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-tint text-brand" aria-hidden="true">
                <component :is="a.icon" class="size-5" />
              </span>
              <span class="font-medium text-navy">{{ a.text }}</span>
            </li>
          </ul>
          <ButtonLink :href="site.maps.directions" external variant="brand" class="mt-6">
            <Navigation class="size-4" aria-hidden="true" /> Wyznacz trasę w Google Maps
          </ButtonLink>
        </div>
      </Container>
    </section>

    <section aria-labelledby="social-tytul" class="py-16 sm:py-20">
      <Container class="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <SectionHeading
          id="social-tytul"
          eyebrow="Social media"
          title="Obserwuj nas"
          lead="Aktualności z życia Centrum i informacje o ofercie publikujemy na Facebooku i Instagramie."
        />
        <SocialButtons class="sm:grid-cols-2" />
      </Container>
    </section>
  </div>
</template>
