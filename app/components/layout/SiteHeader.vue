<script setup lang="ts">
import { ArrowRight, ChevronDown, Clock, MapPin, Menu, Phone, X } from "@lucide/vue";
import { withTrailingSlash } from "ufo";
import { mainNav, offerMenu } from "#shared/navigation";
import { site } from "#shared/site";

const offerPaths = ["/oferta/", "/falauderzeniowa/", "/trtherapy/", "/zabiegi-upiekszajace/", "/twarz/", "/masaze-relaksacyjne/", "/modelowanie-sylwetki/"];

const navItemClass =
  "flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition-colors hover:bg-tint hover:text-brand";

const route = useRoute();
const pathname = computed(() => withTrailingSlash(route.path));
const open = ref(false);
const scrolled = ref(false);

// Panel "Oferta" otwierany kliknieciem. Zapamietujemy sciezke, na ktorej go otwarto,
// wiec po przejsciu na inna strone zamyka sie sam.
const megaPath = ref<string | null>(null);
const megaOpen = computed(() => megaPath.value === pathname.value);
const closeMega = () => (megaPath.value = null);
const toggleMega = () => (megaPath.value = megaOpen.value ? null : pathname.value);
// Elementy z listy v-for, wiec przypisywane funkcja w :ref.
const megaItem = shallowRef<HTMLElement | null>(null);
const megaButton = shallowRef<HTMLElement | null>(null);
const setMegaItem = (el: unknown) => (megaItem.value = el as HTMLElement | null);
const setMegaButton = (el: unknown) => (megaButton.value = el as HTMLElement | null);

watch(megaOpen, (isOpen, _, onCleanup) => {
  if (!isOpen) return;
  const isOutside = (target: EventTarget | null) => !megaItem.value?.contains(target as Node);
  const onPointerDown = (e: PointerEvent) => isOutside(e.target) && closeMega();
  const onFocusIn = (e: FocusEvent) => isOutside(e.target) && closeMega();
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    closeMega();
    megaButton.value?.focus();
  };
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("focusin", onFocusIn);
  document.addEventListener("keydown", onKey);
  onCleanup(() => {
    document.removeEventListener("pointerdown", onPointerDown);
    document.removeEventListener("focusin", onFocusIn);
    document.removeEventListener("keydown", onKey);
  });
});

const onScroll = () => (scrolled.value = window.scrollY > 12);
onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", onScroll));

// Otwarte menu mobilne blokuje przewijanie strony i zamyka sie klawiszem Escape.
watch(open, (isOpen, _, onCleanup) => {
  document.documentElement.style.overflow = isOpen ? "hidden" : "";
  if (!isOpen) return;
  const onKey = (e: KeyboardEvent) => e.key === "Escape" && (open.value = false);
  window.addEventListener("keydown", onKey);
  onCleanup(() => {
    document.documentElement.style.overflow = "";
    window.removeEventListener("keydown", onKey);
  });
});
// Po przejsciu na inna strone (takze przyciskiem "wstecz") menu sie zamyka.
watch(() => route.fullPath, () => (open.value = false));

const isActive = (href: string) => {
  if (href.includes("#")) return false;
  if (href === "/oferta/") return offerPaths.includes(pathname.value);
  return pathname.value === href;
};
const close = () => (open.value = false);
</script>

<template>
  <header
    class="sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow duration-300"
    :class="scrolled ? 'border-line shadow-[0_8px_30px_-18px_rgb(6_47_72/0.35)]' : 'border-transparent'"
  >
    <Container class="flex h-18 items-center justify-between gap-4 lg:h-20">
      <NuxtLink to="/" class="shrink-0" :aria-label="`${site.name} – strona główna`" @click="close">
        <SiteLogo class="h-11 w-auto sm:h-12 lg:h-[3.4rem]" />
      </NuxtLink>

      <nav aria-label="Główna nawigacja" class="hidden xl:block">
        <ul class="flex items-center gap-0.5">
          <template v-for="item in mainNav" :key="item.href">
            <li v-if="item.mega" :ref="setMegaItem" class="relative">
              <button
                :ref="setMegaButton"
                type="button"
                :aria-expanded="megaOpen"
                aria-controls="offer-menu"
                :class="[navItemClass, megaOpen && 'bg-tint', isActive(item.href) || megaOpen ? 'text-brand' : 'text-ink']"
                @click="toggleMega"
              >
                {{ item.label }}
                <ChevronDown class="size-4 transition-transform duration-200" :class="{ 'rotate-180': megaOpen }" aria-hidden="true" />
              </button>
              <div
                id="offer-menu"
                class="absolute left-1/2 top-full z-50 w-200 -translate-x-1/2 pt-3 transition duration-200"
                :class="megaOpen ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-1 opacity-0'"
              >
                <div class="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
                  <div class="grid grid-cols-3 gap-6 p-6">
                    <div v-for="column in offerMenu" :key="column.title">
                      <p class="px-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">{{ column.title }}</p>
                      <ul class="mt-3 space-y-0.5">
                        <li v-for="link in column.links" :key="link.href">
                          <NuxtLink
                            :to="link.href"
                            class="block rounded-xl px-3 py-2 font-medium text-ink transition-colors hover:bg-tint hover:text-brand"
                            @click="closeMega"
                          >
                            {{ link.label }}
                            <span v-if="link.description" class="mt-0.5 block text-xs font-normal text-muted">{{ link.description }}</span>
                          </NuxtLink>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div class="flex items-center justify-between gap-4 bg-tint px-9 py-4 text-sm">
                    <span class="font-medium text-navy">Konsultacja fizjoterapeutyczna dla dorosłych – bezpłatnie</span>
                    <div class="flex shrink-0 items-center gap-5">
                      <NuxtLink to="/oferta/" class="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline" @click="closeMega">
                        Wszystkie zabiegi <ArrowRight class="size-4" aria-hidden="true" />
                      </NuxtLink>
                      <NuxtLink to="/cennik/" class="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline" @click="closeMega">
                        Zobacz cennik <ArrowRight class="size-4" aria-hidden="true" />
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </div>
            </li>
            <li v-else>
              <NuxtLink
                :to="item.href"
                :aria-current="isActive(item.href) ? 'page' : undefined"
                :class="[navItemClass, isActive(item.href) ? 'text-brand' : 'text-ink']"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </template>
        </ul>
      </nav>

      <div class="flex items-center gap-2">
        <a
          :href="site.phones.mobile.href"
          class="group hidden items-center gap-3 rounded-full bg-accent py-1.5 pl-1.5 pr-5 text-white shadow-[0_10px_24px_-10px_rgb(214_18_31/0.7)] transition hover:bg-accent-dark sm:inline-flex"
        >
          <span class="grid size-9 place-items-center rounded-full bg-white/15">
            <Phone class="size-4" aria-hidden="true" />
          </span>
          <span class="leading-tight">
            <span class="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/80">Umów wizytę</span>
            <span class="block font-bold">{{ site.phones.mobile.label }}</span>
          </span>
        </a>
        <a
          :href="site.phones.mobile.href"
          :aria-label="`Zadzwoń: ${site.phones.mobile.label}`"
          class="grid size-11 place-items-center rounded-full bg-accent text-white sm:hidden"
        >
          <Phone class="size-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Zamknij menu' : 'Otwórz menu'"
          class="grid size-11 cursor-pointer place-items-center rounded-full bg-tint text-navy transition hover:bg-mist xl:hidden"
          @click="open = !open"
        >
          <X v-if="open" class="size-6" aria-hidden="true" />
          <Menu v-else class="size-6" aria-hidden="true" />
        </button>
      </div>
    </Container>

    <nav
      v-if="open"
      id="mobile-menu"
      aria-label="Menu"
      class="h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-white lg:h-[calc(100dvh-5rem)] xl:hidden"
    >
      <Container class="grid gap-8 py-6 md:grid-cols-2">
        <ul class="divide-y divide-line">
          <li>
            <NuxtLink to="/" class="block py-3.5 text-lg font-semibold text-navy" @click="close">Strona główna</NuxtLink>
          </li>
          <template v-for="item in mainNav" :key="item.href">
            <li v-if="item.mega">
              <details class="group">
                <summary class="flex cursor-pointer items-center justify-between py-3.5 text-lg font-semibold text-navy">
                  {{ item.label }}
                  <ChevronDown class="details-chevron size-5 text-brand transition-transform" aria-hidden="true" />
                </summary>
                <div class="space-y-5 pb-5 pl-1">
                  <NuxtLink to="/oferta/" class="inline-flex items-center gap-1.5 font-semibold text-brand" @click="close">
                    Wszystkie zabiegi <ArrowRight class="size-4" aria-hidden="true" />
                  </NuxtLink>
                  <div v-for="column in offerMenu" :key="column.title">
                    <p class="text-xs font-bold uppercase tracking-[0.14em] text-muted">{{ column.title }}</p>
                    <ul class="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      <li v-for="link in column.links" :key="link.href">
                        <NuxtLink :to="link.href" class="block py-1.5 text-ink" @click="close">{{ link.label }}</NuxtLink>
                      </li>
                    </ul>
                  </div>
                </div>
              </details>
            </li>
            <li v-else>
              <NuxtLink
                :to="item.href"
                :aria-current="isActive(item.href) ? 'page' : undefined"
                class="block py-3.5 text-lg font-semibold"
                :class="isActive(item.href) ? 'text-brand' : 'text-navy'"
                @click="close"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </template>
        </ul>

        <div class="space-y-6">
          <div class="grid gap-3">
            <a :href="site.phones.mobile.href" class="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-semibold text-white">
              <Phone class="size-5" aria-hidden="true" /> Zadzwoń: {{ site.phones.mobile.label }}
            </a>
            <a
              :href="site.phones.landline.href"
              class="flex items-center justify-center gap-2 rounded-full border border-brand/25 px-5 py-3.5 font-semibold text-brand"
            >
              <Phone class="size-5" aria-hidden="true" /> {{ site.phones.landline.label }}
            </a>
          </div>
          <div>
            <p class="text-sm font-bold uppercase tracking-[0.14em] text-muted">Obserwuj nas</p>
            <SocialButtons class="mt-3" />
          </div>
          <div class="space-y-2 text-muted">
            <p class="flex items-center gap-2">
              <MapPin class="size-4 text-brand" aria-hidden="true" /> {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}
            </p>
            <p class="flex items-center gap-2"><Clock class="size-4 text-brand" aria-hidden="true" /> {{ site.hours.short }}</p>
          </div>
        </div>
      </Container>
    </nav>
  </header>
</template>
