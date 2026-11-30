<script setup lang="ts">
import { breadcrumbJsonLd, type Crumb } from "#shared/seo";

// Naglowek podstrony na granatowym tle (jak slider na SG): okruszki (z danymi strukturalnymi), tytul H1 i lead.
// Tresc przekazywana w slotach (domyslnym i "aside") musi byc przygotowana na ciemne tlo.
const props = defineProps<{ title: string; lead?: string; eyebrow?: string; crumbs: Crumb[] }>();
const slots = defineSlots<{ default?: () => unknown; aside?: () => unknown }>();

const items = computed(() => [{ name: "Strona główna", path: "/" }, ...props.crumbs]);
useJsonLd("breadcrumbs", breadcrumbJsonLd(items.value));
</script>

<template>
  <section class="on-dark relative isolate overflow-hidden bg-navy text-white">
    <Rings class="-right-40 -top-56 -z-10 size-152 text-sky/40" />
    <Container class="py-9 sm:py-12 lg:py-14">
      <Breadcrumbs :items="items" />
      <div class="mt-7" :class="{ 'grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end': slots.aside }">
        <div class="max-w-3xl">
          <Eyebrow v-if="eyebrow" light>{{ eyebrow }}</Eyebrow>
          <h1 class="mt-3 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl">{{ title }}</h1>
          <p v-if="lead" class="mt-5 text-lead leading-relaxed text-white/75">{{ lead }}</p>
          <slot />
        </div>
        <slot name="aside" />
      </div>
    </Container>
  </section>
</template>
