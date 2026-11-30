<script setup lang="ts">
import { galleryFilm, galleryGroups, galleryImages } from "#shared/content";

usePageSeo("zdjecia", "/zdjecia/");
</script>

<template>
  <div>
    <PageHero
      eyebrow="Galeria"
      title="Wnętrza Centrum Medycznego"
      :lead="`${galleryImages.length} zdjęć nowego, wyremontowanego lokalu przy ul. Wierzbickiej 90 – kliknij zdjęcie, aby je powiększyć.`"
      :crumbs="[{ name: 'Galeria', path: '/zdjecia/' }]"
    >
      <nav aria-label="Części galerii" class="mt-7">
        <ul class="flex flex-wrap gap-2">
          <li v-for="group in galleryGroups" :key="group.title">
            <a
              :href="`#${group.slug}`"
              class="block rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              {{ group.title }} <span class="text-white/60">({{ group.images.length }})</span>
            </a>
          </li>
        </ul>
      </nav>
    </PageHero>

    <Container class="space-y-14 py-12 sm:py-16">
      <section v-for="group in galleryGroups" :id="group.slug" :key="group.title" :aria-labelledby="`${group.slug}-tytul`" class="scroll-mt-28">
        <h2 :id="`${group.slug}-tytul`" class="mb-5 text-2xl font-extrabold text-navy">{{ group.title }}</h2>
        <Gallery :images="group.images" />
      </section>

      <section aria-labelledby="film-tytul" class="grid gap-10 rounded-4xl bg-paper p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div>
          <SectionHeading id="film-tytul" eyebrow="Film" title="Zobacz nasze Centrum na filmie" />
          <p class="mt-4 text-lead text-muted">Więcej zdjęć i aktualności publikujemy w mediach społecznościowych.</p>
          <SocialButtons class="mt-6" />
        </div>
        <VideoEmbed provider="youtube" :video-id="galleryFilm" title="Centrum Medyczne FizjoMedica – film" />
      </section>
    </Container>
  </div>
</template>
