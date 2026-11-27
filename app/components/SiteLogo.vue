<script setup lang="ts">
import { site } from "#shared/site";

// Logo z pliku FizjoMedica_logo.svg (warianty generuje scripts/generate-brand.mjs).
defineProps<{ variant?: "color" | "inverse" }>();
</script>

<template>
  <AppImage
    :src="variant === 'inverse' ? '/brand/fizjomedica-logo-inverse.svg' : '/brand/fizjomedica-logo.svg'"
    :alt="site.name"
    :width="582"
    :height="162"
    unoptimized
    loading="eager"
  />
</template>
