<script setup lang="ts">
import { buttonClass, type ButtonSize, type ButtonVariant } from "~/utils/button";

// Link w formie przycisku. Adresy wewnetrzne ("/...") prowadza przez <NuxtLink>, pozostale (tel:, mailto:, zewnetrzne) - zwykly <a>.
const props = withDefaults(
  defineProps<{
    href: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Otwiera link w nowej karcie. */
    external?: boolean;
  }>(),
  { variant: "primary", size: "md" },
);

const internal = computed(() => props.href.startsWith("/") && !props.external);
</script>

<template>
  <NuxtLink v-if="internal" :to="href" :class="buttonClass(variant, size)">
    <slot />
  </NuxtLink>
  <a
    v-else
    :href="href"
    :class="buttonClass(variant, size)"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </a>
</template>
