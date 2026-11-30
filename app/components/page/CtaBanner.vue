<script setup lang="ts">
import { BadgeCheck, Phone } from "@lucide/vue";
import { site } from "#shared/site";

withDefaults(defineProps<{ badge?: string; title?: string; text?: string }>(), {
  badge: "Dla pacjentów dorosłych",
  title: "Bezpłatna konsultacja z fizjoterapeutą",
  text: "Zbadamy, zdiagnozujemy i dobierzemy odpowiednie leczenie fizjoterapeutyczne.",
});
</script>

<template>
  <div class="on-dark relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-brand via-navy-2 to-navy p-7 text-white sm:p-10 lg:p-12">
    <Rings class="-right-36 -top-44 -z-10 size-120 text-white/35" />
    <AppImage
      src="/brand/fizjomedica-figures.svg"
      alt=""
      :width="260"
      :height="260"
      unoptimized
      class="pointer-events-none absolute -bottom-12 right-1/3 -z-10 hidden w-64 opacity-7 lg:block"
    />
    <div class="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
      <div>
        <p v-if="badge" class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-mist">
          <BadgeCheck class="size-4" aria-hidden="true" />
          {{ badge }}
        </p>
        <h2 class="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{{ title }}</h2>
        <p class="mt-3 max-w-2xl text-lead text-white/80">{{ text }}</p>
      </div>
      <div class="flex flex-col gap-3 sm:flex-row lg:flex-col">
        <ButtonLink :href="site.phones.mobile.href" variant="primary" size="lg">
          <Phone class="size-5" aria-hidden="true" />
          Zadzwoń: {{ site.phones.mobile.label }}
        </ButtonLink>
        <ButtonLink href="/kontakt/" variant="ghost" size="lg">Kontakt i dojazd</ButtonLink>
      </div>
    </div>
  </div>
</template>
