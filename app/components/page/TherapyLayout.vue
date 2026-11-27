<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import type { Block } from "#shared/content";
import { medicalPageJsonLd } from "#shared/seo";

type Price = { label: string; price: string | undefined; href?: string };

// Wspolny uklad podstron terapii (fala uderzeniowa, TR-Therapy).
const props = defineProps<{
  path: string;
  crumb: string;
  title: string;
  lead: string;
  therapy: string;
  description: string;
  blocks: Block[];
  prices: Price[];
  related: { label: string; href: string }[];
}>();

const knownPrices = computed(() => props.prices.filter((p): p is Price & { price: string } => Boolean(p.price)));

useJsonLd("page", medicalPageJsonLd({ path: props.path, name: props.crumb, description: props.description, therapy: props.therapy }));
</script>

<template>
  <div>
    <PageHero
      eyebrow="Nowoczesne terapie"
      :title="title"
      :lead="lead"
      :crumbs="[
        { name: 'Oferta', path: '/oferta/' },
        { name: crumb, path },
      ]"
    />
    <Container class="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
      <article class="min-w-0" aria-labelledby="opis-terapii">
        <!-- H2 porzadkuje hierarchie: tresci z JSON zaczynaja sie od naglowkow h3 -->
        <h2 id="opis-terapii" class="mb-6 text-2xl font-extrabold text-navy sm:text-3xl">Opis terapii</h2>
        <Blocks :blocks="blocks" :video-title="crumb" />
      </article>
      <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div v-if="knownPrices.length > 0" class="rounded-3xl border border-line bg-white p-6">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-muted">Cena</p>
          <ul class="mt-3 divide-y divide-line">
            <li v-for="p in knownPrices" :key="p.label" class="flex items-baseline justify-between gap-4 py-2.5">
              <NuxtLink v-if="p.href" :to="p.href" class="text-ink underline decoration-line underline-offset-4 hover:text-brand">{{ p.label }}</NuxtLink>
              <span v-else class="text-ink">{{ p.label }}</span>
              <b class="shrink-0 whitespace-nowrap text-navy">{{ p.price }}</b>
            </li>
          </ul>
          <NuxtLink to="/cennik/" class="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
            Pełny cennik <ArrowRight class="size-4" aria-hidden="true" />
          </NuxtLink>
        </div>
        <SideCta>Zadzwoń, aby umówić zabieg lub zapytać, czy terapia jest wskazana w Twoim przypadku.</SideCta>
        <nav aria-label="Zobacz także" class="rounded-3xl bg-paper p-6">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-muted">Zobacz także</p>
          <ul class="mt-3 space-y-2">
            <li v-for="link in related" :key="link.href">
              <NuxtLink :to="link.href" class="group flex items-center justify-between gap-3 font-semibold text-navy hover:text-brand">
                {{ link.label }}
                <ArrowRight class="size-4 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </aside>
    </Container>
    <Container class="pb-16 sm:pb-20">
      <CtaBanner />
    </Container>
  </div>
</template>
