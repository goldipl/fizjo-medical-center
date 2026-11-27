<script setup lang="ts">
import { physicians, physiotherapists, reception, team } from "#shared/content";
import { memberPath } from "#shared/routes";
import { ORG_ID } from "#shared/seo";
import { absoluteUrl } from "#shared/site";

usePageSeo("zespol", "/zespol/");
useJsonLd("page", {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Zespół Centrum Medycznego FizjoMedica",
  itemListElement: team.map((member, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      url: absoluteUrl(memberPath(member.slug)),
      worksFor: { "@id": ORG_ID },
    },
  })),
});

const grid = "mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4";
const cardSizes = "(min-width: 1280px) 300px, (min-width: 768px) 33vw, 50vw";
</script>

<template>
  <div>
    <PageHero
      eyebrow="Zespół"
      title="Nasz zespół"
      lead="Nasi specjaliści stawiają na rozwój. Ukończyli uniwersytety medyczne i ciągle pogłębiają swoją wiedzę na specjalistycznych kursach – po to, by pacjenci mogli korzystać z nowoczesnych terapii."
      :crumbs="[{ name: 'Zespół', path: '/zespol/' }]"
    />

    <Container class="space-y-16 py-12 sm:space-y-20 sm:py-16">
      <section id="lekarze" aria-labelledby="lekarze-tytul" class="scroll-mt-28">
        <SectionHeading id="lekarze-tytul" eyebrow="Poradnia rehabilitacji NFZ" title="Lekarze specjaliści" />
        <div class="mt-8 grid gap-4 md:grid-cols-2">
          <PhysicianCard v-for="p in physicians" :key="p.name" :physician="p" />
        </div>
      </section>

      <section id="fizjoterapeuci" aria-labelledby="fizjoterapeuci-tytul" class="scroll-mt-28">
        <SectionHeading
          id="fizjoterapeuci-tytul"
          eyebrow="Fizjoterapia"
          title="Fizjoterapeuci"
          lead="Kliknij w zdjęcie, aby poznać wykształcenie, specjalizacje i ukończone kursy."
        />
        <ul :class="grid">
          <li v-for="member in physiotherapists" :key="member.slug">
            <TeamCard :member="member" :sizes="cardSizes" />
          </li>
        </ul>
      </section>

      <section id="rejestracja" aria-labelledby="rejestracja-tytul" class="scroll-mt-28">
        <SectionHeading
          id="rejestracja-tytul"
          eyebrow="Rejestracja"
          title="Rejestracja medyczna"
          lead="Pierwszy kontakt z naszym Centrum – pomoc w umówieniu wizyty i informacje o świadczonych usługach."
        />
        <ul :class="grid">
          <li v-for="member in reception" :key="member.slug">
            <TeamCard :member="member" :sizes="cardSizes" />
          </li>
        </ul>
      </section>

      <CtaBanner />
    </Container>
  </div>
</template>
