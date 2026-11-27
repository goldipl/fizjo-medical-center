<script setup lang="ts">
defineProps<{ light?: boolean }>();
</script>

<template>
  <p class="flex items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-[0.16em]" :class="light ? 'text-mist' : 'text-brand-2'">
    <BrandDots />
    <slot />
  </p>
</template>
