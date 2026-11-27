<script setup lang="ts">
import { ClipboardList, Clock } from "@lucide/vue";
import type { TreatmentPage } from "#shared/content";
import { formatPrice } from "#shared/utils";

// Wspolny uklad podstron zabiegow upiekszajacych (twarz, masaze, modelowanie sylwetki).
const menu = [
  { label: "Twarz", href: "/twarz/" },
  { label: "Masaże relaksacyjne", href: "/masaze-relaksacyjne/" },
  { label: "Modelowanie sylwetki", href: "/modelowanie-sylwetki/" },
];

const props = defineProps<{ page: TreatmentPage; current: string; title: string; lead: string }>();

const crumbLabel = computed(() => menu.find((m) => m.href === props.current)?.label ?? props.title);
const anchor = (i: number) => `zabieg-${i + 1}`;
</script>

<template>
  <div>
    <PageHero
      eyebrow="Zabiegi upiększające"
      :title="title"
      :lead="lead"
      :crumbs="[
        { name: 'Zabiegi upiększające', path: '/zabiegi-upiekszajace/' },
        { name: crumbLabel, path: current },
      ]"
    >
      <nav aria-label="Kategorie zabiegów upiększających" class="mt-7">
        <ul class="flex flex-wrap gap-2">
          <li v-for="item in menu" :key="item.href">
            <NuxtLink
              :to="item.href"
              :aria-current="item.href === current ? 'page' : undefined"
              class="block rounded-full px-4 py-2 text-sm font-semibold transition-colors"
              :class="item.href === current ? 'bg-white text-navy' : 'border border-white/25 text-white hover:border-white hover:bg-white/10'"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </PageHero>

    <Container class="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14">
      <div class="min-w-0">
        <section aria-labelledby="cennik-zabiegow" class="overflow-hidden rounded-3xl border border-line bg-white">
          <h2 id="cennik-zabiegow" class="flex items-center gap-2 border-b border-line bg-paper px-5 py-4 font-display text-lg font-bold text-navy">
            <ClipboardList class="size-5 text-brand" aria-hidden="true" /> Zabiegi i ceny
          </h2>
          <ul class="divide-y divide-line">
            <li v-for="(t, i) in page.treatments" :key="t.title" class="grid gap-2 px-5 py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
              <a :href="`#${anchor(i)}`" class="font-semibold text-brand hover:underline hover:underline-offset-4">{{ t.title }}</a>
              <PriceList :prices="t.prices" />
            </li>
          </ul>
        </section>

        <div class="mt-14 space-y-14">
          <article
            v-for="(t, i) in page.treatments"
            :id="anchor(i)"
            :key="t.title"
            class="scroll-mt-28 border-t border-line pt-10 first:border-0 first:pt-0"
          >
            <h2 class="text-2xl font-extrabold leading-tight text-navy sm:text-3xl">{{ t.title }}</h2>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="(p, k) in t.prices" :key="k" class="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1.5 text-sm text-navy">
                <Clock class="size-3.5 text-brand" aria-hidden="true" />
                <span v-if="p.group" class="font-medium">{{ p.group }}:</span>
                {{ p.label }} – <b>{{ formatPrice(p.price) }}</b>
              </li>
            </ul>
            <div class="mt-6">
              <Blocks :blocks="t.blocks" :video-title="t.title" />
            </div>
            <div v-if="t.video" class="mt-8 max-w-2xl">
              <VideoEmbed provider="youtube" :video-id="t.video" :title="t.title" />
            </div>
          </article>
        </div>
      </div>

      <aside class="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <SideCta title="Zarezerwuj zabieg">Zadzwoń do rejestracji – pomożemy wybrać zabieg i dogodny termin.</SideCta>
        <div>
          <p class="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-muted">Zdjęcia</p>
          <Gallery :images="page.images" columns="lg:grid-cols-2" sizes="(min-width: 1024px) 160px, 50vw" />
        </div>
      </aside>
    </Container>
  </div>
</template>
