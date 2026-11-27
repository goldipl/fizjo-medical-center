<script setup lang="ts">
import { ArrowLeft, ArrowRight, Clock, Pause, Phone, Play } from "@lucide/vue";
import { site } from "#shared/site";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  /** Koncowka tytulu wyrozniona kolorem, np. "w Radomiu". */
  accent?: string;
  text: string;
  cta: { label: string; href: string };
  /** position = CSS object-position, gdy trzeba przesunac kadr. */
  image: { src: string; alt: string; position?: string };
};

const props = defineProps<{ slides: HeroSlide[] }>();

// Czas wyswietlania jednego slajdu (ms).
const DURATION = 7000;

const index = ref(0);
const paused = ref(false);
const hovered = ref(false);
const focused = ref(false);
const touchX = ref<number | null>(null);

// Ustawienie systemowe "ogranicz ruch" - wtedy slider nie przewija sie sam.
const reducedMotion = ref(false);
let motionQuery: MediaQueryList | null = null;
const onMotionChange = () => (reducedMotion.value = Boolean(motionQuery?.matches));
onMounted(() => {
  motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  onMotionChange();
  motionQuery.addEventListener("change", onMotionChange);
});
onBeforeUnmount(() => motionQuery?.removeEventListener("change", onMotionChange));

const count = computed(() => props.slides.length);
const go = (i: number) => (index.value = (i + count.value) % count.value);
// autoplay = slider sam sie przewija; running = w tej chwili nie jest wstrzymany najechaniem/fokusem.
const autoplay = computed(() => count.value > 1 && !paused.value && !reducedMotion.value);
const running = computed(() => autoplay.value && !hovered.value && !focused.value);

// Tekst slajdu wjezdza od dolu, kolejne elementy z opoznieniem; przy wyjsciu szybko znika.
const reveal = (active: boolean, step: number) => ({
  class: ["transition-[opacity,translate] ease-out", active ? "translate-y-0 opacity-100 duration-700" : "translate-y-5 opacity-0 duration-300"],
  style: { transitionDelay: active ? `${200 + step * 110}ms` : "0ms" },
});

const pad = (n: number) => String(n).padStart(2, "0");

const onFocusOut = (e: FocusEvent) => {
  if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node | null)) focused.value = false;
};
const onTouchStart = (e: TouchEvent) => (touchX.value = e.touches[0]?.clientX ?? null);
const onTouchEnd = (e: TouchEvent) => {
  if (touchX.value === null) return;
  const dx = (e.changedTouches[0]?.clientX ?? touchX.value) - touchX.value;
  touchX.value = null;
  if (Math.abs(dx) > 50) go(index.value + (dx < 0 ? 1 : -1));
};

const controlClass =
  "grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-navy";
</script>

<template>
  <section
    aria-roledescription="karuzela"
    aria-label="Centrum Medyczne FizjoMedica – najważniejsze usługi"
    class="on-dark relative isolate overflow-hidden bg-navy text-white lg:flex lg:min-h-[calc((100svh-5rem)*0.6)] lg:items-center xl:min-h-[calc((100svh-7.5rem)*0.6)]"
    @mouseenter="hovered = true"
    @mouseleave="hovered = false"
    @focusin="focused = true"
    @focusout="onFocusOut"
    @touchstart.passive="onTouchStart"
    @touchend="onTouchEnd"
  >
    <!-- Zdjecia: na telefonie pasek u gory, od lg prawa polowa sekcji. -->
    <div class="relative h-60 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
      <!-- Tailwind v4 skaluje wlasciwoscia `scale`, wiec to ja animujemy (powolny "Ken Burns"). -->
      <AppImage
        v-for="(slide, i) in slides"
        :key="slide.image.src"
        :src="slide.image.src"
        :alt="i === index ? slide.image.alt : ''"
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        :loading="i === 0 ? 'eager' : 'lazy'"
        :fetchpriority="i === 0 ? 'high' : 'auto'"
        class="object-cover saturate-[.85]"
        :class="i === index ? 'scale-100 opacity-100' : 'scale-110 opacity-0'"
        :style="{ objectPosition: slide.image.position, transition: 'opacity 1.2s ease, scale 8s ease-out' }"
      />
      <!-- Przejscie zdjecia w granatowy panel z tekstem. -->
      <div
        class="absolute inset-0 bg-linear-to-t from-navy via-navy/10 to-transparent lg:bg-linear-to-r lg:via-navy/25 lg:via-20% lg:to-55%"
        aria-hidden="true"
      />
      <!-- Prawa krawedz karty = prawa krawedz kontenera (max-w-7xl, padding 2rem od lg).
           Od lg zdjecie zajmuje polowe sekcji, wiec 100% - 38rem = (szerokosc sekcji - 80rem) / 2 + 2rem.
           Od lg karta stoi wyzej (bottom-20), bo na dol hero nachodzi karta atutow (Highlights, -mt-14). -->
      <p
        class="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl border border-white/15 bg-navy/60 py-2.5 pl-3 pr-4 backdrop-blur-md sm:bottom-6 sm:right-6 lg:bottom-20 lg:right-[max(2rem,calc(100%_-_38rem))]"
      >
        <Clock class="size-5 text-white/80" aria-hidden="true" />
        <span class="leading-tight">
          <span class="block text-xs text-white/65">Zapraszamy</span>
          <span class="block font-semibold text-white">{{ site.hours.short }}</span>
        </span>
      </p>
    </div>

    <Container class="relative">
      <!-- Dolny odstep zostawia miejsce na karte atutow (Highlights), ktora nachodzi na hero.
           Od lg wieksze odstepy pionowe - hero na desktopie ok. 20% wyzsze niz sama tresc. -->
      <div class="pb-16 pt-9 sm:pb-20 sm:pt-12 lg:w-1/2 lg:pb-38 lg:pr-10 lg:pt-25">
        <!-- Wszystkie slajdy w jednej komorce siatki - wysokosc = najwyzszy slajd, nic nie skacze. -->
        <div class="grid" :aria-live="running ? 'off' : 'polite'">
          <div
            v-for="(slide, i) in slides"
            :key="slide.title"
            role="group"
            aria-roledescription="slajd"
            :aria-label="`${i + 1} z ${count}`"
            :aria-hidden="i !== index"
            :inert="i !== index"
            class="[grid-area:1/1]"
            :class="{ 'pointer-events-none': i !== index }"
          >
            <p
              :class="[reveal(i === index, 0).class, 'text-[0.8rem] font-bold uppercase tracking-[0.16em] text-sky']"
              :style="reveal(i === index, 0).style"
            >
              {{ slide.eyebrow }}
            </p>
            <!-- Rozmiary dobrane tak, by tytuly miescily sie w 2 liniach w polowie ekranu. -->
            <component
              :is="i === 0 ? 'h1' : 'h2'"
              :class="[
                reveal(i === index, 1).class,
                'mt-4 text-[2.3rem] font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[2.25rem] xl:text-[2.85rem]',
              ]"
              :style="reveal(i === index, 1).style"
            >
              {{ slide.title }}<template v-if="slide.accent">
                {{ " " }}<span class="text-sky">{{ slide.accent }}</span>
              </template>
            </component>
            <p :class="[reveal(i === index, 2).class, 'mt-5 max-w-xl text-lg leading-relaxed text-white/75']" :style="reveal(i === index, 2).style">
              {{ slide.text }}
            </p>
            <div :class="[reveal(i === index, 3).class, 'mt-8 flex flex-wrap gap-3']" :style="reveal(i === index, 3).style">
              <ButtonLink :href="site.phones.mobile.href" size="lg">
                <Phone class="size-5" aria-hidden="true" />
                <!-- Na lg (wąska kolumna) bez numeru - jest w naglowku - zeby przyciski zmiescily sie w rzedzie -->
                Umów wizytę<span class="lg:hidden xl:inline">{{ site.phones.mobile.label }}</span>
              </ButtonLink>
              <ButtonLink :href="slide.cta.href" variant="ghost" size="lg">
                {{ slide.cta.label }} <ArrowRight class="size-5" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>
        </div>

        <div v-if="count > 1" class="mt-10 flex items-center gap-4 sm:gap-6">
          <p class="shrink-0 font-display text-sm font-semibold tabular-nums text-white/55">
            <span class="text-white">{{ pad(index + 1) }}</span> / {{ pad(count) }}
          </p>
          <div class="flex flex-1 items-center gap-2 sm:max-w-60">
            <button
              v-for="(slide, i) in slides"
              :key="slide.title"
              type="button"
              :aria-label="`Slajd ${i + 1}: ${slide.eyebrow}`"
              :aria-current="i === index ? 'true' : undefined"
              class="group flex-1 cursor-pointer py-3"
              @click="go(i)"
            >
              <span class="block h-0.5 overflow-hidden rounded-full bg-white/20 transition-colors group-hover:bg-white/40">
                <!-- Pasek postepu; po jego zakonczeniu przechodzimy do nastepnego slajdu. -->
                <span
                  v-if="i === index"
                  :key="index"
                  class="block h-full origin-left bg-white"
                  :style="
                    autoplay ? { animation: `hero-progress ${DURATION}ms linear forwards`, animationPlayState: running ? 'running' : 'paused' } : undefined
                  "
                  @animationend="go(index + 1)"
                />
              </span>
            </button>
          </div>
          <div class="ml-auto flex shrink-0 gap-2">
            <button
              v-if="!reducedMotion"
              type="button"
              :aria-label="paused ? 'Wznów automatyczne przewijanie' : 'Zatrzymaj automatyczne przewijanie'"
              :class="controlClass"
              @click="paused = !paused"
            >
              <Play v-if="paused" class="size-4" aria-hidden="true" />
              <Pause v-else class="size-4" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Poprzedni slajd" :class="controlClass" @click="go(index - 1)">
              <ArrowLeft class="size-4" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Następny slajd" :class="controlClass" @click="go(index + 1)">
              <ArrowRight class="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </Container>
  </section>
</template>
