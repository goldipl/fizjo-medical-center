<script setup lang="ts">
import { ArrowRight } from "@lucide/vue";
import type { TeamMember } from "#shared/content";
import { memberPath } from "#shared/routes";

withDefaults(
  defineProps<{
    member: TeamMember;
    /** Znacznik naglowka z imieniem. */
    as?: string;
    sizes?: string;
  }>(),
  { as: "h3", sizes: "(min-width: 1280px) 280px, (min-width: 768px) 33vw, 70vw" },
);
</script>

<template>
  <NuxtLink
    :to="memberPath(member.slug)"
    class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift"
  >
    <span class="relative block aspect-4/5 overflow-hidden bg-tint">
      <AppImage
        :src="member.photo"
        :alt="`${member.name} – ${member.role}`"
        fill
        :sizes="sizes"
        class="object-cover object-top transition-transform duration-700 group-hover:scale-105"
      />
    </span>
    <div class="flex flex-1 flex-col p-4 sm:p-5">
      <component :is="as" class="font-display text-lg font-bold leading-snug text-navy">{{ member.name }}</component>
      <p class="mt-0.5 text-sm text-muted">{{ member.role }}</p>
      <p class="mt-3 flex flex-wrap gap-1.5">
        <span v-for="tag in member.tags.slice(0, 2)" :key="tag" class="rounded-full bg-tint px-2.5 py-1 text-xs font-medium text-brand">{{ tag }}</span>
      </p>
      <span class="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
        Poznaj specjalistę
        <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </div>
  </NuxtLink>
</template>
