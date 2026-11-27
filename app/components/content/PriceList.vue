<script setup lang="ts">
import type { Treatment } from "#shared/content";
import { formatPrice } from "#shared/utils";

defineProps<{ prices: Treatment["prices"] }>();
</script>

<template>
  <ul class="space-y-1 text-sm sm:text-right">
    <li v-for="(p, i) in prices" :key="i">
      <span v-if="p.group && p.group !== prices[i - 1]?.group" class="mt-2 block font-semibold text-navy first:mt-0">{{ p.group }}</span>
      <span class="text-muted">{{ p.label }}</span> – <b class="text-navy">{{ formatPrice(p.price) }}</b>
    </li>
  </ul>
</template>
