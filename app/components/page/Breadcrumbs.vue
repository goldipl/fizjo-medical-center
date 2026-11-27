<script setup lang="ts">
import { ChevronRight } from "@lucide/vue";
import type { Crumb } from "#shared/seo";

defineProps<{ items: Crumb[] }>();
</script>

<template>
  <nav aria-label="Ścieżka nawigacji">
    <ol class="flex flex-wrap items-center gap-1.5 text-sm text-white/65">
      <li v-for="(item, i) in items" :key="item.path" class="flex items-center gap-1.5">
        <ChevronRight v-if="i > 0" class="size-3.5 text-white/35" aria-hidden="true" />
        <NuxtLink v-if="i < items.length - 1" :to="item.path" class="transition hover:text-white hover:underline hover:underline-offset-4">
          {{ item.name }}
        </NuxtLink>
        <span v-else aria-current="page" class="font-medium text-white">{{ item.name }}</span>
      </li>
    </ol>
  </nav>
</template>
