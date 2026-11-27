<script setup lang="ts">
import { ChevronLeft, ChevronRight } from "@lucide/vue";

// Przewijana pozioma lista (natywne przewijanie + przyciski). Elementy listy przekazujemy jako <li>.
defineProps<{ label: string }>();
const slots = defineSlots<{ default: () => unknown; footer?: () => unknown }>();

const list = ref<HTMLUListElement | null>(null);
const scroll = (direction: 1 | -1) => {
  const el = list.value;
  if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: "smooth" });
};
</script>

<template>
  <div>
    <ul
      ref="list"
      :aria-label="label"
      class="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 pt-1 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0"
    >
      <slot />
    </ul>
    <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
      <slot v-if="slots.footer" name="footer" />
      <span v-else />
      <div class="flex gap-2">
        <button
          type="button"
          aria-label="Przewiń w lewo"
          class="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand"
          @click="scroll(-1)"
        >
          <ChevronLeft class="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Przewiń w prawo"
          class="grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-white text-navy transition hover:border-brand hover:text-brand"
          @click="scroll(1)"
        >
          <ChevronRight class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</template>
