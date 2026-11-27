<script setup lang="ts">
import { Clock } from "@lucide/vue";
import { site } from "#shared/site";
</script>

<template>
  <div class="rounded-2xl border border-line bg-white p-5">
    <h3 class="flex items-center gap-2 font-display text-lg font-bold text-navy">
      <Clock class="size-5 text-brand" aria-hidden="true" /> Godziny otwarcia
    </h3>
    <dl class="mt-3 divide-y divide-line">
      <div v-for="row in site.hours.rows" :key="row.label" class="flex items-center justify-between gap-4 py-2.5">
        <dt class="text-muted">{{ row.label }}</dt>
        <dd class="font-semibold" :class="row.open ? 'text-navy' : 'text-muted'">{{ row.value }}</dd>
      </div>
    </dl>
    <p class="mt-3 text-sm text-muted">Rehabilitację z dojazdem do domu pacjenta umawiamy indywidualnie.</p>
  </div>
</template>
