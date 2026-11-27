<script setup lang="ts">
import { Clock, Phone } from "@lucide/vue";
import { site } from "#shared/site";

// Karta "Umow wizyte" do bocznych kolumn podstron.
withDefaults(defineProps<{ title?: string }>(), { title: "Umów wizytę" });
const slots = defineSlots<{ default?: () => unknown }>();
</script>

<template>
  <div class="on-dark relative overflow-hidden rounded-3xl bg-navy p-6 text-white">
    <div class="absolute -right-16 -top-16 size-48 rounded-full bg-brand/60 blur-2xl" aria-hidden="true" />
    <div class="relative">
      <p class="font-display text-xl font-bold">{{ title }}</p>
      <div v-if="slots.default" class="mt-2 text-sm leading-relaxed text-white/75"><slot /></div>
      <div class="mt-5 grid gap-2.5">
        <ButtonLink :href="site.phones.mobile.href" variant="primary" class="w-full">
          <Phone class="size-4" aria-hidden="true" /> {{ site.phones.mobile.label }}
        </ButtonLink>
        <ButtonLink :href="site.phones.landline.href" variant="ghost" class="w-full">
          <Phone class="size-4" aria-hidden="true" /> {{ site.phones.landline.label }}
        </ButtonLink>
      </div>
      <p class="mt-4 flex items-center gap-2 text-sm text-white/75"><Clock class="size-4 text-sky" aria-hidden="true" /> {{ site.hours.short }}</p>
      <div class="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm text-white/75">
        Obserwuj nas
        <SocialIconLinks variant="dark" />
      </div>
    </div>
  </div>
</template>
