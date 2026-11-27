<script setup lang="ts">
import { Play } from "@lucide/vue";

// Film laduje sie dopiero po kliknieciu: strona jest szybsza i nie laczy sie z YouTube/Facebookiem bez potrzeby.
const props = defineProps<{
  provider: "youtube" | "facebook";
  /** Identyfikator filmu YouTube. */
  videoId?: string;
  /** Adres osadzenia filmu z Facebooka. */
  src?: string;
  title?: string;
}>();

const active = ref(false);
const service = computed(() => (props.provider === "youtube" ? "YouTube" : "Facebook"));
const embedSrc = computed(() =>
  props.provider === "youtube" ? `https://www.youtube-nocookie.com/embed/${props.videoId}?autoplay=1&rel=0` : props.src,
);
</script>

<template>
  <div class="relative aspect-video w-full overflow-hidden rounded-3xl bg-linear-to-br from-navy via-navy-2 to-brand">
    <iframe
      v-if="active"
      :src="embedSrc"
      :title="`${title ?? 'Film'} (${service})`"
      allow="autoplay; encrypted-media; picture-in-picture; web-share"
      allowfullscreen
      class="absolute inset-0 size-full border-0"
    />
    <button
      v-else
      type="button"
      class="group absolute inset-0 flex size-full cursor-pointer flex-col items-center justify-center gap-4 p-4 text-white"
      @click="active = true"
    >
      <Rings class="left-1/2 top-1/2 size-[130%] -translate-x-1/2 -translate-y-1/2 text-white/25" />
      <span
        class="relative grid size-16 place-items-center rounded-full bg-white text-accent shadow-lift transition-transform duration-300 group-hover:scale-110 sm:size-20"
      >
        <Play class="ml-1 size-7 fill-current sm:size-8" aria-hidden="true" />
      </span>
      <span class="relative text-center">
        <span class="block font-display font-bold sm:text-lg">Odtwórz film</span>
        <span class="mt-1 block text-xs text-white/70">Film z serwisu {{ service }} załaduje się po kliknięciu</span>
      </span>
    </button>
  </div>
</template>
