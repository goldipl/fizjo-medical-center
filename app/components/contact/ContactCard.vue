<script setup lang="ts">
import type { Component } from "vue";

defineProps<{ href: string; icon: Component; label: string; external?: boolean }>();
</script>

<template>
  <a
    :href="href"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    class="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft"
  >
    <span class="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
      <component :is="icon" class="size-5" aria-hidden="true" />
    </span>
    <span class="min-w-0 leading-snug">
      <span class="block text-xs font-bold uppercase tracking-[0.08em] text-muted">{{ label }}</span>
      <span class="block wrap-break-word font-semibold text-navy"><slot /></span>
    </span>
  </a>
</template>
