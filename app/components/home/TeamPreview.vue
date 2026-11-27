<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { physicians, physiotherapists, reception } from "#shared/content";

const members = [...physiotherapists, ...reception];
</script>

<template>
  <section id="zespol" aria-labelledby="zespol-heading" class="scroll-mt-24 py-20 sm:py-24">
    <Container>
      <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          id="zespol-heading"
          eyebrow="Nasz zespół"
          title="Specjaliści, którzy stale się rozwijają"
          lead="Magistrowie fizjoterapii po uniwersytetach medycznych i lekarze specjaliści poradni rehabilitacji NFZ. Kliknij, aby poznać kwalifikacje i ukończone kursy."
          class="max-w-3xl"
        />
        <ButtonLink href="/zespol/" variant="outline">Cały zespół <ArrowRight class="size-4" aria-hidden="true" /></ButtonLink>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-2">
        <PhysicianCard v-for="p in physicians" :key="p.name" :physician="p" />
      </div>

      <div class="mt-8">
        <ScrollCarousel label="Fizjoterapeuci i rejestracja">
          <li v-for="member in members" :key="member.slug" class="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] xl:w-[calc((100%-3rem)/4)]">
            <TeamCard :member="member" />
          </li>
        </ScrollCarousel>
      </div>
    </Container>
  </section>
</template>
