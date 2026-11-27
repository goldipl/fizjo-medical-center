<script setup lang="ts">
import { ArrowRight, BadgeCheck, FileText } from "@lucide/vue";
import { documentationFees, priceCategories } from "#shared/content";
import { priceCatalogJsonLd } from "#shared/seo";

usePageSeo("cennik", "/cennik/");
useJsonLd("page", priceCatalogJsonLd(priceCategories));

const { query, matches } = useListFilter();
const categories = priceCategories.map((category) => ({
  ...category,
  items: category.items.map((item) => ({ ...item, text: searchable(item.name, ...item.details, item.price) })),
}));
const fees = documentationFees.items.map((fee) => ({ fee, text: searchable(fee) }));
const noResults = computed(() => !categories.some((c) => c.items.some((i) => matches(i.text))) && !fees.some((f) => matches(f.text)));
</script>

<template>
  <div>
    <PageHero
      eyebrow="Cennik"
      title="Cennik zabiegów"
      lead="Ceny usług świadczonych odpłatnie. Świadczenia realizowane w ramach umowy z NFZ są dla pacjentów bezpłatne – wymagane jest skierowanie."
      :crumbs="[{ name: 'Cennik', path: '/cennik/' }]"
    />

    <Container class="grid gap-10 py-12 sm:py-16 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-14">
      <aside class="order-last space-y-6 lg:order-first lg:sticky lg:top-28 lg:self-start">
        <nav aria-label="Kategorie cennika" class="hidden lg:block">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-muted">Kategorie</p>
          <ul class="mt-2 border-l border-line">
            <li v-for="category in categories" :key="category.id">
              <a
                :href="`#${category.id}`"
                class="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand"
              >
                {{ category.title }}
              </a>
            </li>
            <li>
              <a
                href="#dokumentacja"
                class="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink transition hover:border-brand hover:text-brand"
              >
                Dokumentacja medyczna
              </a>
            </li>
          </ul>
        </nav>
        <SideCta>Masz pytania o zabieg lub cenę? Zadzwoń – chętnie pomożemy.</SideCta>
      </aside>

      <div class="min-w-0">
        <div class="mb-6 flex items-start gap-4 rounded-3xl border border-leaf/25 bg-leaf/7 p-5">
          <BadgeCheck class="mt-0.5 size-6 shrink-0 text-leaf-dark" aria-hidden="true" />
          <p class="text-ink">
            <strong class="text-navy">Konsultacja fizjoterapeutyczna osób dorosłych jest bezpłatna</strong> – obejmuje badanie i dobór zabiegów.
            Ceny zabiegów upiększających znajdziesz na stronach
            <NuxtLink to="/twarz/" class="font-semibold text-brand underline underline-offset-2">Twarz</NuxtLink>,
            <NuxtLink to="/masaze-relaksacyjne/" class="font-semibold text-brand underline underline-offset-2">Masaże relaksacyjne</NuxtLink>
            i
            <NuxtLink to="/modelowanie-sylwetki/" class="font-semibold text-brand underline underline-offset-2">Modelowanie sylwetki</NuxtLink>.
          </p>
        </div>

        <ListFilter
          v-model="query"
          placeholder="Szukaj w cenniku, np. masaż, laser, blizna…"
          empty-text="Brak wyników – spróbuj innego słowa."
          :empty="noResults"
        />

        <div class="mt-6 space-y-10">
          <section
            v-for="category in categories"
            :id="category.id"
            :key="category.id"
            :hidden="!category.items.some((i) => matches(i.text))"
            :aria-labelledby="`${category.id}-tytul`"
            class="scroll-mt-28"
          >
            <h2 :id="`${category.id}-tytul`" class="text-xl font-extrabold text-navy sm:text-2xl">{{ category.title }}</h2>
            <ul class="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-white">
              <li
                v-for="item in category.items"
                :key="item.name"
                :hidden="!matches(item.text)"
                class="flex items-start justify-between gap-6 px-5 py-4"
                :class="{ 'bg-paper': !item.price }"
              >
                <div class="min-w-0">
                  <p :class="item.price ? 'text-ink' : 'font-semibold text-navy'">{{ item.name }}</p>
                  <ul v-if="item.details.length > 0" class="mt-1 space-y-0.5 text-sm text-muted">
                    <li v-for="detail in item.details" :key="detail">{{ detail }}</li>
                  </ul>
                </div>
                <p
                  v-if="item.price"
                  class="shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-sm font-bold"
                  :class="item.price === 'bezpłatnie' ? 'bg-leaf/12 text-leaf-dark' : 'bg-tint text-navy'"
                >
                  {{ item.price }}
                </p>
              </li>
            </ul>
          </section>

          <section
            id="dokumentacja"
            :hidden="!fees.some((f) => matches(f.text))"
            aria-labelledby="dokumentacja-tytul"
            class="scroll-mt-28 rounded-3xl bg-paper p-6"
          >
            <h2 id="dokumentacja-tytul" class="flex items-center gap-2 text-lg font-extrabold text-navy">
              <FileText class="size-5 text-brand" aria-hidden="true" /> {{ documentationFees.title }}
            </h2>
            <ul class="mt-3 space-y-2">
              <li v-for="f in fees" :key="f.fee" :hidden="!matches(f.text)" class="text-ink">{{ f.fee }}</li>
            </ul>
            <NuxtLink to="/dla-pacjenta/" class="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
              Informacje dla pacjenta <ArrowRight class="size-4" aria-hidden="true" />
            </NuxtLink>
          </section>
        </div>
      </div>
    </Container>
  </div>
</template>
