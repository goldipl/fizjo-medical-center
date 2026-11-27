<script setup lang="ts">
// Okragle ikony z linkami do profili.
const iconVariants = {
  topbar: "size-7 bg-white/10 text-white hover:bg-white hover:text-navy",
  light: "size-10 bg-tint text-brand hover:bg-brand hover:text-white",
  dark: "size-10 bg-white/10 text-white hover:bg-white hover:text-navy",
  brand: "size-11 text-white shadow-soft hover:-translate-y-0.5",
} as const;

withDefaults(defineProps<{ variant?: "topbar" | "light" | "dark" | "brand" }>(), { variant: "light" });
</script>

<template>
  <ul class="flex items-center gap-2">
    <li v-for="s in socials" :key="s.key">
      <a
        :href="s.url"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`${s.label}: ${s.handle} (otwiera się w nowej karcie)`"
        :title="`${s.label} – ${s.handle}`"
        class="grid place-items-center rounded-full transition-all duration-200"
        :class="[iconVariants[variant], variant === 'brand' && s.brandBg]"
      >
        <component :is="s.icon" :class="variant === 'topbar' ? 'size-3.5' : 'size-[1.15rem]'" />
      </a>
    </li>
  </ul>
</template>
