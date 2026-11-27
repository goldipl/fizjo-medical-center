<script setup lang="ts">
// Tresci pochodza z wlasnych plikow content/*.json (przeniesione ze starej strony), nie od uzytkownikow.
defineProps<{ html: string }>();
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <div class="rich" v-html="html" />
</template>
