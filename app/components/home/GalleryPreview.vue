<script setup lang="ts">
import { ArrowUpRight, Images } from "@lucide/vue";
import { galleryGroupOf, galleryImage, galleryImages } from "#shared/content";
import { plural } from "#shared/utils";

const tiles = [
  { n: 8, class: "col-span-2 row-span-2" },
  { n: 14, class: "" },
  { n: 26, class: "" },
  { n: 18, class: "" },
  { n: 35, class: "" },
].map((tile, i) => {
  const image = galleryImage(tile.n);
  const group = galleryGroupOf(image);
  return { ...tile, image, group, count: group.images.length, large: i === 0 };
});

// Na urzadzeniach z kursorem podpis pojawia sie dopiero po najechaniu / fokusie;
// na dotykowych (bez hover) jest widoczny caly czas, zeby bylo wiadomo, dokad prowadzi kafelek.
const revealOnHover = "transition duration-500 ease-out [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100";
</script>

<template>
  <section aria-labelledby="galeria-heading" class="bg-paper py-20 sm:py-24">
    <Container>
      <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          id="galeria-heading"
          eyebrow="Galeria"
          title="Zobacz, jak u nas jest"
          lead="Nowy, wyremontowany lokal: recepcja i poczekalnia, sala kinezyterapii, gabinety fizykoterapii, hydroterapia oraz gabinety masażu i SPA."
          class="max-w-3xl"
        />
        <ButtonLink href="/zdjecia/" variant="outline">
          <Images class="size-4" aria-hidden="true" /> Wszystkie zdjęcia ({{ galleryImages.length }})
        </ButtonLink>
      </div>
      <ul class="mt-10 grid auto-rows-36 grid-cols-2 gap-3 sm:auto-rows-48 md:grid-cols-4 lg:auto-rows-52">
        <li v-for="tile in tiles" :key="tile.n" class="relative" :class="tile.class">
          <NuxtLink
            :to="`/zdjecia/#${tile.group.slug}`"
            class="group relative block size-full overflow-hidden rounded-3xl bg-tint outline-offset-4 focus-visible:outline-2 focus-visible:outline-brand"
          >
            <AppImage
              :src="tile.image.src"
              :alt="tile.image.alt"
              fill
              :sizes="tile.large ? '(min-width: 768px) 50vw, 100vw' : '(min-width: 768px) 25vw, 50vw'"
              class="object-cover transition-transform duration-700 ease-out group-hover:scale-105 group-focus-visible:scale-105"
            />
            <span class="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-navy/85 via-navy/30 to-transparent" :class="revealOnHover" aria-hidden="true" />
            <span
              class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 text-white [@media(hover:hover)]:translate-y-2 group-hover:translate-y-0 group-focus-visible:translate-y-0"
              :class="[tile.large ? 'p-5 sm:p-6' : 'p-3.5 sm:p-4', revealOnHover]"
            >
              <span class="min-w-0">
                <span class="block font-semibold leading-tight" :class="tile.large ? 'text-lg sm:text-xl' : 'text-sm sm:text-base'">{{ tile.group.title }}</span>
                <span class="mt-0.5 block text-xs text-white/75 sm:text-sm">{{ tile.count }} {{ plural(tile.count, "zdjęcie", "zdjęcia", "zdjęć") }}</span>
              </span>
              <span
                class="shrink-0 place-items-center rounded-full bg-white text-navy"
                :class="tile.large ? 'grid size-11' : 'hidden size-9 sm:grid'"
                aria-hidden="true"
              >
                <ArrowUpRight :class="tile.large ? 'size-5' : 'size-4'" />
              </span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </Container>
  </section>
</template>
