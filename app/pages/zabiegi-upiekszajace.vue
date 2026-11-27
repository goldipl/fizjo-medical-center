<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import { beauty } from "#shared/content";

usePageSeo("zabiegi-upiekszajace", "/zabiegi-upiekszajace/");
</script>

<template>
  <div>
    <PageHero
      eyebrow="SPA w FizjoMedica"
      title="Zabiegi upiększające"
      :lead="beauty.lead"
      :crumbs="[{ name: 'Zabiegi upiększające', path: '/zabiegi-upiekszajace/' }]"
    />
    <Container class="py-12 sm:py-16">
      <h2 class="sr-only">Kategorie zabiegów</h2>
      <ul class="grid gap-6 md:grid-cols-3">
        <li v-for="card in beauty.cards" :key="card.href">
          <NuxtLink
            :to="card.href"
            class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span class="relative block aspect-3/2 overflow-hidden bg-tint">
              <AppImage
                :src="card.image"
                :alt="card.title"
                fill
                sizes="(min-width: 768px) 400px, 100vw"
                class="scale-104 object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </span>
            <span class="flex flex-1 flex-col p-6">
              <span class="font-display text-2xl font-extrabold text-navy">{{ card.title }}</span>
              <span class="mt-2 block leading-relaxed text-muted">{{ card.description }}</span>
              <span class="mt-auto flex items-center gap-2 pt-5 font-semibold text-brand">
                Zabiegi i ceny <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </span>
          </NuxtLink>
        </li>
      </ul>
      <CtaBanner
        class="mt-16"
        badge="Zabiegi upiększające"
        title="Zarezerwuj zabieg w naszym SPA"
        text="Zadzwoń do rejestracji – pomożemy wybrać zabieg i dogodny termin."
      />
    </Container>
  </div>
</template>
