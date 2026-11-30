<script setup lang="ts">
import type { NuxtError } from "#app";
import { TITLE_SUFFIX } from "#shared/content";

// Strona bledu. Przy generowaniu statycznym powstaje z niej 404.html (experimental.prerenderErrorPages).
const props = defineProps<{ error: NuxtError }>();
const notFound = computed(() => (props.error.status ?? props.error.statusCode) === 404);
const title = computed(() => (notFound.value ? "Nie znaleziono strony" : "Wystąpił błąd"));

useHead({ title: () => `${title.value} | ${TITLE_SUFFIX}` });
useSeoMeta({ robots: "noindex, follow" });
</script>

<template>
  <NuxtLayout>
    <section class="relative isolate overflow-hidden bg-linear-to-b from-tint to-white py-24 sm:py-32">
      <Rings class="left-1/2 top-1/2 -z-10 size-168 -translate-x-1/2 -translate-y-1/2 text-halo" />
      <Container class="text-center">
        <p class="text-gradient-brand font-display text-7xl font-extrabold sm:text-8xl">{{ error.status ?? error.statusCode ?? 500 }}</p>
        <h1 class="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">{{ title }}</h1>
        <p v-if="notFound" class="mx-auto mt-4 max-w-xl text-lead text-muted">
          Strona mogła zostać przeniesiona lub usunięta. Sprawdź adres albo przejdź do jednej z poniższych stron.
        </p>
        <p v-else class="mx-auto mt-4 max-w-xl text-lead text-muted">
          Spróbuj odświeżyć stronę za chwilę albo przejdź do jednej z poniższych stron.
        </p>
        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="brand">Strona główna</ButtonLink>
          <ButtonLink href="/oferta/" variant="outline">Oferta</ButtonLink>
          <ButtonLink href="/cennik/" variant="outline">Cennik</ButtonLink>
          <ButtonLink href="/kontakt/" variant="outline">Kontakt</ButtonLink>
        </div>
      </Container>
    </section>
  </NuxtLayout>
</template>
