<script setup lang="ts">
import { ArrowRight, ChevronDown, Flower2, Radio, Waves } from "@lucide/vue";
import { metaDescription, offerCategories, offerSections } from "#shared/content";
import { medicalPageJsonLd } from "#shared/seo";
import { absoluteUrl } from "#shared/site";
import { stripHtml } from "#shared/utils";

usePageSeo("oferta", "/oferta/");

// Sekcje, ktore maja osobne, rozbudowane podstrony.
const dedicatedPages: Record<string, { href: string; label: string }> = {
  "fala-uderzeniowa": { href: "/falauderzeniowa/", label: "Więcej o terapii falą uderzeniową" },
};

const featured = [
  { icon: Waves, title: "Fala uderzeniowa", text: "Leczenie bólu i stanów zapalnych", href: "/falauderzeniowa/" },
  { icon: Radio, title: "TR-Therapy", text: "Terapia radiofalowa ukierunkowana", href: "/trtherapy/" },
  { icon: Flower2, title: "Zabiegi upiększające", text: "Twarz, masaże, modelowanie sylwetki", href: "/zabiegi-upiekszajace/" },
];

const { query, matches } = useListFilter();
const sections = offerSections.map((section) => ({
  ...section,
  dedicated: dedicatedPages[section.id],
  text: searchable(
    section.title,
    section.summary,
    ...section.blocks.map((b) => (b.type === "html" ? stripHtml(b.html) : "")),
    dedicatedPages[section.id]?.label ?? "",
  ),
}));
const categories = offerCategories.map((category) => ({ ...category, sections: sections.filter((s) => s.category === category.id) }));
const noResults = computed(() => !sections.some((s) => matches(s.text)));

useJsonLd("page", [
  medicalPageJsonLd({ path: "/oferta/", name: "Oferta – fizjoterapia, fizykoterapia i masaż", description: metaDescription("oferta") }),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Zabiegi w Centrum Medycznym FizjoMedica",
    itemListElement: offerSections.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: s.title,
      url: absoluteUrl(`/oferta/#${s.id}`),
    })),
  },
]);
</script>

<template>
  <div>
    <PageHero
      eyebrow="Oferta"
      title="Fizjoterapia, fizykoterapia i masaż"
      lead="Pełny zakres zabiegów rehabilitacyjnych dla dzieci i dorosłych – z opisem działania, wskazań i przeciwwskazań. Rozwiń wybraną metodę lub wyszukaj dolegliwość."
      :crumbs="[{ name: 'Oferta', path: '/oferta/' }]"
    />

    <Container class="grid gap-10 py-12 sm:py-16 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-14">
      <aside class="order-last space-y-6 lg:order-first">
        <nav aria-label="Spis zabiegów" class="hidden lg:block">
          <div v-for="category in categories" :key="category.id" class="mb-6">
            <a :href="`#${category.id}`" class="text-xs font-bold uppercase tracking-[0.14em] text-muted hover:text-brand">{{ category.title }}</a>
            <ul class="mt-2 border-l border-line">
              <li v-for="s in category.sections" :key="s.id">
                <a
                  :href="`#${s.id}`"
                  class="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand"
                >
                  {{ s.title }}
                </a>
              </li>
            </ul>
          </div>
        </nav>
        <div class="lg:sticky lg:top-28">
          <SideCta>Nie wiesz, który zabieg wybrać? Konsultacja fizjoterapeutyczna dla dorosłych jest bezpłatna.</SideCta>
        </div>
      </aside>

      <div class="min-w-0">
        <ListFilter
          v-model="query"
          placeholder="Szukaj zabiegu lub dolegliwości, np. kręgosłup, obrzęk, bark…"
          empty-text="Brak wyników – spróbuj innego słowa lub zadzwoń do rejestracji."
          :empty="noResults"
        />

        <ul class="mt-4 grid gap-3 sm:grid-cols-3">
          <li v-for="f in featured" :key="f.href">
            <NuxtLink
              :to="f.href"
              class="group flex h-full items-center gap-3 rounded-2xl border border-line bg-white p-4 transition hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft"
            >
              <IconBadge class="size-11">
                <component :is="f.icon" class="size-5" />
              </IconBadge>
              <span class="min-w-0 leading-snug">
                <span class="block font-semibold text-navy group-hover:text-brand">{{ f.title }}</span>
                <span class="block text-sm text-muted">{{ f.text }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>

        <section
          v-for="category in categories"
          :id="category.id"
          :key="category.id"
          :hidden="!category.sections.some((s) => matches(s.text))"
          :aria-labelledby="`${category.id}-tytul`"
          class="mt-14 scroll-mt-28"
        >
          <h2 :id="`${category.id}-tytul`" class="text-2xl font-extrabold text-navy sm:text-3xl">{{ category.title }}</h2>
          <p class="mt-2 text-muted">{{ category.description }}</p>
          <div class="mt-6 space-y-3">
            <details
              v-for="section in category.sections"
              :id="section.id"
              :key="section.id"
              :hidden="!matches(section.text)"
              class="group scroll-mt-28 rounded-3xl border border-line bg-white transition-shadow open:shadow-soft"
            >
              <!-- summary moze zawierac tylko naglowki i tresc frazowa - stad siatka zamiast opakowania -->
              <summary class="grid cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-x-4 p-5 sm:p-6">
                <h3 class="col-start-1 font-display text-lg font-bold text-navy sm:text-xl">{{ section.title }}</h3>
                <span class="col-start-1 mt-1.5 block text-[0.95rem] leading-relaxed text-muted">{{ section.summary }}</span>
                <span
                  class="col-start-2 row-span-2 row-start-1 mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-tint text-brand transition group-hover:bg-brand group-hover:text-white"
                >
                  <ChevronDown class="details-chevron size-5 transition-transform" aria-hidden="true" />
                  <span class="sr-only">Rozwiń opis</span>
                </span>
              </summary>
              <div class="border-t border-line px-5 pb-6 pt-5 sm:px-6">
                <Blocks :blocks="section.blocks" :video-title="section.title" />
                <NuxtLink
                  v-if="section.dedicated"
                  :to="section.dedicated.href"
                  class="mt-6 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline hover:underline-offset-4"
                >
                  {{ section.dedicated.label }} <ArrowRight class="size-4" aria-hidden="true" />
                </NuxtLink>
              </div>
            </details>
          </div>
        </section>

        <CtaBanner class="mt-16" />
      </div>
    </Container>
  </div>
</template>
