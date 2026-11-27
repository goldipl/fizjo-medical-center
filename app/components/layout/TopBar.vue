<script setup lang="ts">
import { Clock, Mail, MapPin, Phone } from "@lucide/vue";
import { site } from "#shared/site";
</script>

<template>
  <div class="on-dark hidden bg-navy text-[0.84rem] text-white/80 xl:block">
    <Container class="flex h-10 items-center justify-between gap-6">
      <div class="flex items-center gap-6">
        <a :href="site.maps.place" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 transition hover:text-white">
          <MapPin class="size-4 text-sky" aria-hidden="true" />
          {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}
        </a>
        <span class="flex items-center gap-2">
          <Clock class="size-4 text-sky" aria-hidden="true" />
          Otwarte {{ site.hours.short }}
        </span>
      </div>
      <div class="flex items-center gap-6">
        <a :href="site.phones.landline.href" class="flex items-center gap-2 transition hover:text-white">
          <Phone class="size-4 text-sky" aria-hidden="true" />
          {{ site.phones.landline.label }}
        </a>
        <a :href="`mailto:${site.email}`" class="flex items-center gap-2 transition hover:text-white">
          <Mail class="size-4 text-sky" aria-hidden="true" />
          {{ site.email }}
        </a>
        <div class="flex items-center gap-2.5 border-l border-white/15 pl-6">
          <span class="text-white/60">Obserwuj nas</span>
          <SocialIconLinks variant="topbar" />
        </div>
      </div>
    </Container>
  </div>
</template>
