<script setup lang="ts">
import { Search } from "@lucide/vue";

// Pole wyszukiwania listy (filtrowanie robi strona przez useListFilter).
const query = defineModel<string>({ required: true });
defineProps<{ placeholder: string; emptyText: string; empty: boolean }>();

// Link z kotwica (np. /oferta/#krioterapia) od razu otwiera wlasciwa sekcje.
const route = useRoute();
const openFromHash = () => {
  const id = decodeURIComponent(location.hash.slice(1));
  const el = id ? document.getElementById(id) : null;
  if (el instanceof HTMLDetailsElement) {
    el.open = true;
    el.scrollIntoView({ block: "start" });
  }
};
onMounted(() => {
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
});
onBeforeUnmount(() => window.removeEventListener("hashchange", openFromHash));
watch(
  () => route.hash,
  () => nextTick(openFromHash),
);
</script>

<template>
  <div>
    <label class="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-3.5 shadow-soft transition focus-within:border-brand">
      <Search class="size-5 shrink-0 text-brand" aria-hidden="true" />
      <span class="sr-only">{{ placeholder }}</span>
      <input v-model="query" type="search" :placeholder="placeholder" class="w-full bg-transparent text-ink outline-none placeholder:text-muted">
    </label>
    <p class="mt-3 text-sm text-muted" role="status">{{ empty ? emptyText : "" }}</p>
  </div>
</template>
