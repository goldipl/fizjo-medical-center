<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    eyebrow?: string;
    title: string;
    lead?: string;
    align?: "left" | "center";
    /** Znacznik naglowka. */
    as?: string;
    light?: boolean;
    /** id naglowka (do aria-labelledby sekcji). */
    id?: string;
  }>(),
  { align: "left", as: "h2" },
);

const centered = computed(() => props.align === "center");
</script>

<template>
  <div :class="{ 'mx-auto max-w-3xl text-center': centered }">
    <Eyebrow v-if="eyebrow" :light="light" :class="{ 'justify-center': centered }">{{ eyebrow }}</Eyebrow>
    <component
      :is="as"
      :id="id"
      class="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]"
      :class="light ? 'text-white' : 'text-navy'"
    >
      {{ title }}
    </component>
    <p
      v-if="lead"
      class="mt-4 text-lead leading-relaxed"
      :class="[light ? 'text-white/80' : 'text-muted', { 'mx-auto max-w-2xl': centered }]"
    >
      {{ lead }}
    </p>
  </div>
</template>
