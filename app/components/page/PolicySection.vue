<script setup lang="ts">
defineProps<{ title: string }>();
</script>

<template>
  <section class="border-t border-line pt-8 first:border-0 first:pt-0">
    <h2 class="font-display text-xl font-extrabold text-navy sm:text-2xl">{{ title }}</h2>
    <div class="rich mt-4 text-ink"><slot /></div>
  </section>
</template>
