<script setup lang="ts">
import type { HeroSlide } from "./HeroSlider.vue";

// Slajdy hero. Pierwszy slajd zawiera naglowek H1 strony.
// Zdjecia: najlepiej min. 1000 px szerokosci (zajmuja polowe ekranu).
const slides: HeroSlide[] = [
  {
    eyebrow: "Centrum Medyczne FizjoMedica · Radom",
    title: "Fizjoterapia i rehabilitacja",
    accent: "w Radomiu",
    text: "Rehabilitacja niemowląt, dzieci i dorosłych – w ramach NFZ, LUX MED i prywatnie. Doświadczony zespół i indywidualne podejście.",
    cta: { label: "Zobacz ofertę", href: "/oferta/" },
    image: { src: "/assets/img/face01.jpg", alt: "Fizjoterapeuta podczas terapii czaszkowo-krzyżowej", position: "50% 35%" },
  },
  {
    eyebrow: "Nowoczesne terapie",
    title: "Fala uderzeniowa – skuteczne leczenie bólu",
    text: "Nieinwazyjna terapia m.in. ostrogi piętowej, łokcia tenisisty i zwapnień w obrębie barku.",
    cta: { label: "Poznaj terapię", href: "/falauderzeniowa/" },
    image: { src: "/assets/img/hero/fala-uderzeniowa.jpg", alt: "Zabieg falą uderzeniową w okolicy barku", position: "40% 50%" },
  },
  {
    eyebrow: "Masaże",
    title: "Masaże lecznicze i relaksacyjne",
    text: "Masaż częściowy i całego ciała, drenaż limfatyczny oraz masaże, które redukują napięcie i stres.",
    cta: { label: "Zobacz masaże", href: "/masaze-relaksacyjne/" },
    image: { src: "/assets/img/spa/massage01.jpg", alt: "Masaż pleców w gabinecie FizjoMedica", position: "60% 50%" },
  },
  {
    eyebrow: "Zabiegi upiększające",
    title: "Nowoczesne zabiegi na twarz",
    text: "Oxybrazja, masaż Kobido i TR-Beauty – profesjonalna pielęgnacja, która przywraca skórze blask.",
    cta: { label: "Zobacz zabiegi", href: "/twarz/" },
    image: { src: "/assets/img/spa/trbeauty-twarz.jpg", alt: "Zabieg TR-Beauty na twarz", position: "35% 50%" },
  },
];
</script>

<template>
  <HeroSlider :slides="slides" />
</template>
