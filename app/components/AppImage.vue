<script setup lang="ts">
// Odpowiednik next/image dla statycznej strony: srcset z wersjami WebP (scripts/optimize-images.mjs),
// leniwe ladowanie i tryb `fill` (obraz wypelnia rodzica z position: relative).
const props = withDefaults(
  defineProps<{
    src: string;
    alt: string;
    width?: number;
    height?: number;
    sizes?: string;
    fill?: boolean;
    loading?: "lazy" | "eager";
    fetchpriority?: "high" | "low" | "auto";
    /** Plik bez przetwarzania (np. SVG). */
    unoptimized?: boolean;
  }>(),
  { loading: "lazy" },
);

const sources = computed(() => {
  if (props.unoptimized || !isOptimizable(props.src)) return { src: props.src };
  const { widths, kind } = imageWidths(props.width, props.sizes);
  return {
    src: imageUrl(props.src, widths.at(-1)!),
    srcset: widths.map((w, i) => `${imageUrl(props.src, w)} ${kind === "w" ? w : i + 1}${kind}`).join(", "),
    sizes: kind === "w" ? (props.sizes ?? "100vw") : undefined,
  };
});

const fillStyle = { position: "absolute", inset: "0", width: "100%", height: "100%", color: "transparent" } as const;
</script>

<template>
  <img
    :src="sources.src"
    :srcset="sources.srcset"
    :sizes="sources.sizes"
    :alt="alt"
    :width="fill ? undefined : width"
    :height="fill ? undefined : height"
    :loading="loading"
    :fetchpriority="fetchpriority"
    decoding="async"
    :style="fill ? fillStyle : { color: 'transparent' }"
  >
</template>
