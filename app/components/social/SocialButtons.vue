<script setup lang="ts">
// Duze przyciski z nazwa profilu - do stopki, kontaktu i menu mobilnego.
// Domyslnie jedna kolumna (pelna nazwa profilu); w szerokich miejscach przekaz np. class="sm:grid-cols-2".
withDefaults(defineProps<{ tone?: "light" | "dark" }>(), { tone: "light" });
</script>

<template>
  <ul class="grid gap-3">
    <li v-for="s in socials" :key="s.key">
      <a
        :href="s.url"
        target="_blank"
        rel="noopener noreferrer"
        class="group flex items-center gap-3 rounded-2xl border p-3 pr-4 transition-all duration-200"
        :class="
          tone === 'dark'
            ? 'border-white/15 bg-white/5 hover:border-white/40 hover:bg-white/10'
            : 'border-line bg-white hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft'
        "
      >
        <span class="grid size-11 shrink-0 place-items-center rounded-xl text-white" :class="s.brandBg">
          <component :is="s.icon" class="size-5" />
        </span>
        <span class="min-w-0 leading-tight">
          <span class="block font-bold" :class="tone === 'dark' ? 'text-white' : 'text-navy'">{{ s.label }}</span>
          <span class="block truncate text-sm" :class="tone === 'dark' ? 'text-white/65' : 'text-muted'">{{ s.handle }}</span>
        </span>
        <span class="sr-only"> (otwiera się w nowej karcie)</span>
      </a>
    </li>
  </ul>
</template>
