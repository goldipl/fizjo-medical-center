<script setup lang="ts">
import { ArrowUpRight } from "@lucide/vue";

// Prosty pasek z linkami do profili spolecznosciowych Centrum.
</script>

<template>
  <section id="social-media" aria-labelledby="social-heading" class="scroll-mt-24 pb-20 sm:pb-24">
    <Container>
      <div
        class="flex flex-col gap-6 rounded-2xl border border-line bg-paper p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10"
      >
        <div>
          <Eyebrow>Social media</Eyebrow>
          <h2 id="social-heading" class="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">Bądź z nami na bieżąco</h2>
          <p class="mt-2 max-w-xl text-muted">Aktualności z życia Centrum i informacje o ofercie publikujemy na Facebooku i Instagramie.</p>
        </div>
        <ul class="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:shrink-0">
          <li v-for="s in socials" :key="s.key">
            <a
              :href="s.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center gap-3 rounded-xl border border-line bg-white p-3 pr-4 transition hover:border-brand/30 hover:shadow-soft"
            >
              <span class="grid size-11 shrink-0 place-items-center rounded-xl text-white transition group-hover:brightness-110" :class="s.brandBg">
                <component :is="s.icon" class="size-5" />
              </span>
              <span class="min-w-0 leading-tight">
                <span class="block font-bold text-navy">{{ s.label }}</span>
                <span class="block truncate text-sm text-muted">{{ s.handle }}</span>
              </span>
              <ArrowUpRight class="ml-auto size-4 shrink-0 text-muted transition-colors group-hover:text-brand" aria-hidden="true" />
              <span class="sr-only"> (otwiera się w nowej karcie)</span>
            </a>
          </li>
        </ul>
      </div>
    </Container>
  </section>
</template>
