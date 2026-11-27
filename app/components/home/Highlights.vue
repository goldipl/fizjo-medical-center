<script setup lang="ts">
import { Baby, BadgeCheck, House, ShieldCheck } from "@lucide/vue";

const highlights = [
  { icon: ShieldCheck, title: "Umowy z NFZ i LUX MED", text: "Świadczenia w ramach umów oraz prywatnie" },
  { icon: BadgeCheck, title: "Bezpłatna konsultacja", text: "Badanie i dobór zabiegów dla dorosłych" },
  { icon: Baby, title: "Dzieci i dorośli", text: "Rehabilitacja niemowląt, dzieci i dorosłych" },
  { icon: House, title: "Rehabilitacja domowa", text: "Fizjoterapeuta z dojazdem do pacjenta" },
];
</script>

<!-- Pasek atutow: biala karta nachodzaca na dolna krawedz hero (laczy granatowe hero z jasna trescia).
     Wielkosc zakladki musi pasowac do dolnego odstepu w HeroSlider (pb-16 / sm:pb-20 / lg:pb-38).
     Linie miedzy kafelkami = tlo karty przeswitujace przez gap-px, wiec dzialaja w kazdym ukladzie siatki. -->
<template>
  <section aria-label="Najważniejsze informacje" class="relative z-10">
    <Container>
      <ul
        class="-mt-8 grid gap-px overflow-hidden rounded-3xl bg-line shadow-lift ring-1 ring-line sm:-mt-10 sm:grid-cols-2 lg:-mt-14 xl:grid-cols-4"
      >
        <li v-for="h in highlights" :key="h.title" class="flex items-center gap-4 bg-white p-5 sm:p-6">
          <IconBadge>
            <component :is="h.icon" class="size-6" :stroke-width="1.75" />
          </IconBadge>
          <div class="min-w-0">
            <p class="font-display font-bold leading-tight text-navy">{{ h.title }}</p>
            <p class="mt-1 text-sm leading-snug text-muted">{{ h.text }}</p>
          </div>
        </li>
      </ul>
    </Container>
  </section>
</template>
