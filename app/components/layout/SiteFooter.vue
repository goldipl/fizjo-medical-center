<script setup lang="ts">
import { Clock, Mail, MapPin, Phone } from "@lucide/vue";
import { footerNav } from "#shared/navigation";
import { site } from "#shared/site";

// Rok z chwili generowania strony (przekazywany do przegladarki w payloadzie, wiec hydratacja sie zgadza).
const year = useState("footer-year", () => new Date().getFullYear());
</script>

<template>
  <footer class="on-dark relative isolate overflow-hidden bg-navy text-white/75">
    <Rings class="-right-56 -top-64 -z-10 size-160 text-sky/40" />

    <Container class="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.2fr] lg:gap-10 lg:py-20">
      <div>
        <NuxtLink to="/" :aria-label="`${site.name} – strona główna`" class="inline-block">
          <SiteLogo variant="inverse" class="h-14 w-auto" />
        </NuxtLink>
        <p class="mt-6 max-w-sm leading-relaxed">
          Centrum fizjoterapii i rehabilitacji w Radomiu. Od {{ site.foundingYear }} roku pomagamy pacjentom wracać do sprawności – w ramach
          umów z NFZ i LUX&nbsp;MED oraz prywatnie.
        </p>
        <p class="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-white">Obserwuj nas</p>
        <SocialButtons tone="dark" class="mt-3 max-w-xs" />
      </div>

      <nav v-for="column in footerNav" :key="column.title" :aria-label="column.title">
        <p class="font-display text-lg font-bold text-white">{{ column.title }}</p>
        <ul class="mt-5 space-y-3">
          <li v-for="link in column.links" :key="link.href">
            <NuxtLink :to="link.href" class="transition hover:text-white hover:underline hover:underline-offset-4">{{ link.label }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <p class="font-display text-lg font-bold text-white">Kontakt</p>
        <address class="mt-5 space-y-3.5 not-italic">
          <a :href="site.maps.place" target="_blank" rel="noopener noreferrer" class="flex gap-3 transition hover:text-white">
            <MapPin class="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
            <span>
              {{ site.legalName }}
              <br>
              {{ site.address.street }}, {{ site.address.postalCode }} {{ site.address.city }}
            </span>
          </a>
          <a :href="site.phones.mobile.href" class="flex gap-3 transition hover:text-white">
            <Phone class="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
            <span>
              {{ site.phones.mobile.label }}
              <span class="text-white/45"> · </span>
              {{ site.phones.landline.label }}
            </span>
          </a>
          <a :href="`mailto:${site.email}`" class="flex gap-3 transition hover:text-white">
            <Mail class="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
            {{ site.email }}
          </a>
          <p class="flex gap-3">
            <Clock class="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
            <span>{{ site.hours.rows[0].label }}: {{ site.hours.rows[0].value }}</span>
          </p>
        </address>
      </div>
    </Container>

    <div class="border-t border-white/10">
      <Container class="flex flex-col gap-3 py-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
        <p>
          © {{ year }} {{ site.legalName }} · Wszelkie prawa zastrzeżone – zakaz kopiowania, cytowania lub przetwarzania w jakiejkolwiek
          formie bez naszej zgody.
        </p>
        <p class="shrink-0">
          Projekt i realizacja:
          <a :href="site.author.url" target="_blank" rel="noopener noreferrer" class="font-medium text-white/80 underline-offset-4 hover:underline">
            {{ site.author.name }}
          </a>
        </p>
      </Container>
    </div>
  </footer>
</template>
