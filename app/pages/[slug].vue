<script setup lang="ts">
import { ArrowLeft } from "@lucide/vue";
import { findMember, physiotherapists, type TeamMember } from "#shared/content";
import { memberPath } from "#shared/routes";
import { personJsonLd } from "#shared/seo";

// Profile zespolu pod dotychczasowymi adresami (np. /marcin-drewin/). Nieznany slug = 404.
definePageMeta({
  validate: (route) => Boolean(findMember(String(route.params.slug))),
});

const route = useRoute();
const person = findMember(String(route.params.slug))!;
const path = memberPath(person.slug);
const ctaText = "Zadzwoń do rejestracji, aby umówić wizytę lub zapytać o wolne terminy.";

// Najpierw osoby o podobnych specjalizacjach, potem pozostale.
function related(member: TeamMember) {
  return physiotherapists
    .filter((p) => p.slug !== member.slug)
    .map((p, index) => ({ p, index, score: p.tags.filter((t) => member.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 4)
    .map(({ p }) => p);
}

usePageSeo(person.slug, path);
useJsonLd("page", personJsonLd(person, path));
</script>

<template>
  <div>
    <PageHero
      :eyebrow="person.role"
      :title="person.name"
      :crumbs="[
        { name: 'Zespół', path: '/zespol/' },
        { name: person.name, path },
      ]"
    >
      <ul class="mt-5 flex flex-wrap gap-2" aria-label="Specjalizacje">
        <li v-for="tag in person.tags" :key="tag" class="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/90">
          {{ tag }}
        </li>
      </ul>
    </PageHero>

    <Container class="grid gap-10 py-12 sm:py-16 md:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
      <aside class="space-y-6 md:sticky md:top-28 md:self-start">
        <div class="relative mx-auto aspect-4/5 max-w-80 overflow-hidden rounded-3xl bg-tint shadow-soft">
          <AppImage
            :src="person.photo"
            :alt="`${person.name} – ${person.role}`"
            fill
            loading="eager"
            fetchpriority="high"
            sizes="320px"
            class="object-cover object-top"
          />
        </div>
        <!-- Na szerszych ekranach karta jest w kolumnie bocznej, na telefonie - pod biogramem -->
        <SideCta class="hidden md:block">{{ ctaText }}</SideCta>
      </aside>
      <article class="min-w-0 max-w-3xl">
        <Blocks :blocks="person.blocks" />
        <SideCta class="mt-10 md:hidden">{{ ctaText }}</SideCta>
        <NuxtLink to="/zespol/" class="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4">
          <ArrowLeft class="size-4" aria-hidden="true" /> Wróć do zespołu
        </NuxtLink>
      </article>
    </Container>

    <section aria-labelledby="inni-specjalisci" class="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading id="inni-specjalisci" eyebrow="Zespół" title="Poznaj także" />
        <ul class="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          <li v-for="member in related(person)" :key="member.slug">
            <TeamCard :member="member" sizes="(min-width: 1024px) 300px, 50vw" />
          </li>
        </ul>
      </Container>
    </section>
  </div>
</template>
