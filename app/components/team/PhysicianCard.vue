<script setup lang="ts">
import { Stethoscope } from "@lucide/vue";
import type { Physician } from "#shared/content";

withDefaults(defineProps<{ physician: Physician; as?: string }>(), { as: "h3" });
</script>

<template>
  <div class="flex items-center gap-4 rounded-3xl border border-line bg-white p-5">
    <span class="grid size-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand to-sky text-white" aria-hidden="true">
      <Stethoscope class="size-7" />
    </span>
    <div class="min-w-0">
      <component :is="as" class="font-display text-lg font-bold text-navy">{{ physician.name }}</component>
      <p class="text-muted">{{ physician.role }}</p>
      <p class="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-leaf-dark">Poradnia rehabilitacji NFZ</p>
    </div>
  </div>
</template>
