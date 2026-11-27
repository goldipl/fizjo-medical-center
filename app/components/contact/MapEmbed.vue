<script setup lang="ts">
import { MapPin, Navigation } from "@lucide/vue";
import { site } from "#shared/site";

// Mapa Google laduje sie dopiero po kliknieciu - szybsza strona i brak cookies Google bez zgody.
const active = ref(false);
</script>

<template>
  <div class="relative flex min-h-88 flex-col overflow-hidden rounded-3xl border border-line bg-tint">
    <iframe
      v-if="active"
      :src="site.maps.embed"
      :title="`Mapa dojazdu: ${site.name}, ${site.address.street}, ${site.address.city}`"
      referrerpolicy="no-referrer-when-downgrade"
      allowfullscreen
      class="absolute inset-0 size-full border-0"
    />
    <!-- Zaslepka jest w przeplywie dokumentu, wiec pole rosnie razem z trescia (waskie ekrany). -->
    <div v-else class="relative flex flex-1 flex-col items-center justify-center gap-5 px-6 py-10 text-center">
      <MapBackdrop />
      <span class="relative grid size-16 place-items-center rounded-full bg-accent text-white shadow-lift ring-8 ring-white/70">
        <MapPin class="size-7" aria-hidden="true" />
      </span>
      <div class="relative rounded-2xl bg-white/85 px-5 py-3 backdrop-blur">
        <p class="font-display text-lg font-bold text-navy">{{ site.name }}</p>
        <p class="text-muted">{{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}</p>
      </div>
      <div class="relative flex flex-wrap justify-center gap-3">
        <button type="button" :class="buttonClass('brand')" @click="active = true">Pokaż mapę</button>
        <a :href="site.maps.directions" target="_blank" rel="noopener noreferrer" :class="buttonClass('outline')">
          <Navigation class="size-4" aria-hidden="true" />
          Wyznacz trasę
          <span class="sr-only"> (Google Maps, nowa karta)</span>
        </a>
      </div>
      <p class="relative max-w-xs text-xs leading-relaxed text-muted">
        Mapa zostanie załadowana z serwisu Google Maps dopiero po kliknięciu „Pokaż mapę”.
      </p>
    </div>
  </div>
</template>
