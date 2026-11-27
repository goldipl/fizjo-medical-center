<script setup lang="ts">
import { ArrowRight, Check } from "@lucide/vue";

const therapies = [
  {
    title: "Fala uderzeniowa",
    href: "/falauderzeniowa/",
    image: "/assets/img/impactis-m-aparat-do-terapii-fala-uderzeniowa-1.jpg",
    alt: "Aparat do terapii falą uderzeniową",
    zoom: false,
    text: "Gdy klasyczna fizykoterapia nie przynosi efektów. Fala działa przeciwbólowo, poprawia przepływ krwi i stymuluje regenerację tkanek – często wystarczy kilka zabiegów.",
    points: ["Ostroga piętowa i zapalenie powięzi podeszwowej", "Łokieć tenisisty i łokieć golfisty", "Zwapnienia i bóle stawu barkowego"],
  },
  {
    title: "TR-Therapy",
    href: "/trtherapy/",
    image: "/assets/img/trtherapy/btl-aplikator.jpg",
    alt: "Aplikator urządzenia BTL-6000 TR-Therapy",
    zoom: false,
    text: "BTL-6000 TR-Therapy przenosi fale o częstotliwości radiowej przez tkanki, wywołując ich selektywne przegrzanie. Efekty terapii zostały potwierdzone naukowo.",
    points: ["Natychmiastowa ulga w bólu", "Rozluźnienie mięśni i redukcja obrzęków", "Przyspieszona regeneracja tkanek"],
  },
  {
    title: "Zabiegi upiększające",
    href: "/zabiegi-upiekszajace/",
    image: "/assets/img/spa/spa01.jpg",
    alt: "Zabieg na twarz w SPA Centrum FizjoMedica",
    // zdjecie ma wtopiona ramke - lekkie powiekszenie ja ukrywa
    zoom: true,
    text: "Zabiegi na twarz i ciało oraz masaże relaksacyjne w naszym SPA – wykonywane przez fizjoterapeutów z wiedzą o pracy z tkankami miękkimi.",
    points: ["Oxybrazja, masaż Kobido, TR-Beauty", "Masaż balijski i rytuał gorącymi kamieniami", "Bańka chińska i fala uderzeniowa na cellulit"],
  },
];
</script>

<template>
  <section aria-labelledby="terapie-heading" class="bg-paper py-20 sm:py-24">
    <Container>
      <SectionHeading
        id="terapie-heading"
        align="center"
        eyebrow="Nowoczesne terapie"
        title="Specjalistyczne metody leczenia"
        lead="Poza klasyczną fizjoterapią korzystamy z nowoczesnych urządzeń – m.in. do terapii falą uderzeniową i terapii radiofalowej."
      />
      <ul class="mt-12 grid gap-6 lg:grid-cols-3">
        <li v-for="t in therapies" :key="t.href">
          <NuxtLink
            :to="t.href"
            class="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
          >
            <span class="relative block aspect-16/10 overflow-hidden bg-tint">
              <AppImage
                :src="t.image"
                :alt="t.alt"
                fill
                sizes="(min-width: 1024px) 400px, 100vw"
                class="object-cover transition-transform duration-700"
                :class="t.zoom ? 'scale-106 group-hover:scale-110' : 'group-hover:scale-105'"
              />
            </span>
            <div class="flex flex-1 flex-col p-6 sm:p-7">
              <h3 class="font-display text-2xl font-extrabold text-navy">{{ t.title }}</h3>
              <p class="mt-3 leading-relaxed text-muted">{{ t.text }}</p>
              <ul class="mt-5 space-y-2.5">
                <li v-for="p in t.points" :key="p" class="flex gap-2.5 text-[0.95rem] text-ink">
                  <Check class="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden="true" />
                  {{ p }}
                </li>
              </ul>
              <span class="mt-auto flex items-center gap-1.5 pt-6 font-semibold text-brand">
                Szczegóły terapii
                <ArrowRight class="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </Container>
  </section>
</template>
