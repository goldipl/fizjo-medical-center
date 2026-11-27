<script setup lang="ts">
import { ChevronLeft, ChevronRight, X, ZoomIn } from "@lucide/vue";
import type { Img } from "#shared/content";

const props = withDefaults(
  defineProps<{
    images: Img[];
    columns?: string;
    /** Dla grafik z tekstem (np. strony broszur): pokazuje caly obraz zamiast kadru 3:2. */
    uncropped?: boolean;
    sizes?: string;
  }>(),
  { columns: "sm:grid-cols-2 lg:grid-cols-3", uncropped: false, sizes: "(min-width: 1024px) 33vw, 50vw" },
);

const index = ref<number | null>(null);
const dialog = ref<HTMLDialogElement | null>(null);
const current = computed(() => (index.value === null ? null : props.images[index.value]));

const step = (delta: number) => {
  if (index.value !== null) index.value = (index.value + delta + props.images.length) % props.images.length;
};
const close = () => (index.value = null);

// Podglad w natywnym <dialog>: Escape zamyka, strzalki zmieniaja zdjecie.
watch(index, (i) => {
  if (i === null) dialog.value?.close();
  else if (!dialog.value?.open) dialog.value?.showModal();
});

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
};
</script>

<template>
  <ul class="grid select-none grid-cols-2 gap-2 sm:gap-3" :class="columns">
    <li v-for="(image, i) in images" :key="image.src">
      <button
        type="button"
        :aria-label="`Powiększ zdjęcie: ${image.alt}`"
        class="group relative block w-full cursor-pointer overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-lift focus-visible:shadow-lift"
        :class="uncropped ? 'border border-line bg-white' : 'aspect-3/2 bg-tint'"
        @click="index = i"
      >
        <AppImage
          v-if="uncropped"
          :src="image.src"
          :alt="image.alt"
          :width="960"
          :height="1300"
          sizes="(min-width: 640px) 50vw, 100vw"
          class="h-auto w-full"
        />
        <AppImage
          v-else
          :src="image.src"
          :alt="image.alt"
          fill
          :sizes="sizes"
          class="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-106 motion-safe:group-focus-visible:scale-106"
        />
        <!-- Przyciemnienie + ikona lupy na srodku: jasny sygnal "kliknij, aby powiekszyc" -->
        <span
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 grid place-items-center bg-navy/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <span
            class="grid size-12 scale-75 place-items-center rounded-full bg-white text-navy shadow-lift transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-100 group-focus-visible:scale-100"
          >
            <ZoomIn class="size-5" />
          </span>
        </span>
      </button>
    </li>
  </ul>

  <dialog
    ref="dialog"
    aria-label="Podgląd zdjęcia"
    class="fixed inset-0 m-0 size-full max-h-none max-w-none select-none bg-transparent backdrop:bg-navy/92 backdrop:backdrop-blur-sm"
    @close="close"
    @keydown="onKeydown"
  >
    <div v-if="current" class="flex h-dvh w-full flex-col items-center justify-center gap-4 p-4" @click.self="close">
      <img :src="current.src" :alt="current.alt" class="max-h-[80dvh] max-w-full rounded-xl object-contain shadow-lift">
      <p class="max-w-2xl text-center text-sm text-white/85">
        <span class="font-semibold text-white">{{ (index ?? 0) + 1 }} / {{ images.length }}</span>
        <span class="mx-2 text-white/40">·</span>
        {{ current.alt }}
      </p>
      <button
        type="button"
        aria-label="Zamknij podgląd"
        class="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
        @click="close"
      >
        <X class="size-5" aria-hidden="true" />
      </button>
      <template v-if="images.length > 1">
        <button
          type="button"
          aria-label="Poprzednie zdjęcie"
          class="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
          @click="step(-1)"
        >
          <ChevronLeft class="size-6" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Następne zdjęcie"
          class="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white text-navy shadow-soft"
          @click="step(1)"
        >
          <ChevronRight class="size-6" aria-hidden="true" />
        </button>
      </template>
    </div>
  </dialog>
</template>
