<script setup lang="ts">
import { Activity, Armchair, ArrowRight, BadgePercent, CalendarCheck, Clock, HeartHandshake, MapPinned } from "@lucide/vue";
import { site } from "#shared/site";

const reasons = [
  {
    icon: HeartHandshake,
    title: "Fachowe, indywidualne podejście",
    text: "Pacjenci, którzy wybiorą naszą przychodnię, spotkają się z miłą i fachową obsługą, celnymi diagnozami i odpowiednim leczeniem.",
  },
  {
    icon: Clock,
    title: "Godziny otwarcia dopasowane do pacjenta",
    text: "Przychodnia jest otwarta od poniedziałku do piątku w godz. 7:00–18:00. Dojazd do pacjenta dopasowany indywidualnie według życzenia.",
  },
  {
    icon: CalendarCheck,
    title: "Krótkie terminy realizacji",
    text: "Pacjentów obsługujemy sprawnie i kompleksowo. Nasza oferta obejmuje szeroki zakres zabiegów rehabilitacyjnych i zajęć dostosowanych do potrzeb pacjenta.",
  },
  {
    icon: BadgePercent,
    title: "Przystępna cena",
    text: "Dbamy o przystępne ceny usług. Przy części zabiegów można skorzystać z pakietów – szczegóły znajdziesz w cenniku.",
  },
  {
    icon: Activity,
    title: "Nowoczesny sprzęt",
    text: "Usługi wykonujemy na najnowszej generacji urządzeniach i przyrządach rehabilitacyjnych.",
  },
  {
    icon: Armchair,
    title: "Przyjemne i czyste otoczenie",
    text: "Nowy, wyremontowany lokal przystosowany dla osób niepełnosprawnych. Do dyspozycji pacjentów: szatnie, łazienki i aneks wypoczynkowy.",
  },
  {
    icon: MapPinned,
    title: "Łatwy dojazd",
    text: "Przystanki autobusowe kilkadziesiąt metrów od przychodni, przejście dla pieszych tuż przy lokalu i duży parking.",
  },
];
</script>

<template>
  <section aria-labelledby="dlaczego-heading" class="on-dark relative isolate overflow-clip bg-navy py-20 text-white sm:py-24">
    <Rings class="-left-72 -top-72 -z-10 size-200 text-sky/50" />
    <AppImage
      src="/brand/fizjomedica-figures.svg"
      alt=""
      :width="420"
      :height="420"
      unoptimized
      class="pointer-events-none absolute -bottom-24 -right-16 -z-10 w-104 opacity-6"
    />
    <Container class="grid gap-12 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">
      <div class="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          id="dlaczego-heading"
          light
          eyebrow="Dlaczego my?"
          title="Co wyróżnia nasze Centrum?"
          lead="Wiedza i doświadczenie zespołu, nowoczesne wyposażenie oraz komfortowe, dostępne miejsce leczenia."
        />
        <div class="mt-8 flex flex-wrap gap-3">
          <ButtonLink :href="site.phones.mobile.href" variant="primary">Umów wizytę</ButtonLink>
          <ButtonLink href="/zespol/" variant="ghost">Poznaj zespół <ArrowRight class="size-4" aria-hidden="true" /></ButtonLink>
        </div>
      </div>
      <ol class="grid gap-4 sm:grid-cols-2">
        <li v-for="(r, i) in reasons" :key="r.title" class="rounded-3xl border border-white/10 bg-white/4 p-6 transition hover:bg-white/7">
          <div class="flex items-center justify-between">
            <span class="grid size-12 place-items-center rounded-2xl bg-white/10 text-sky" aria-hidden="true">
              <component :is="r.icon" class="size-6" />
            </span>
            <span class="font-display text-sm font-bold text-white/60" aria-hidden="true">0{{ i + 1 }}</span>
          </div>
          <h3 class="mt-5 font-display text-lg font-bold">{{ r.title }}</h3>
          <p class="mt-2 leading-relaxed text-white/75">{{ r.text }}</p>
        </li>
        <li class="flex flex-col justify-between rounded-3xl bg-linear-to-br from-accent to-accent-dark p-6">
          <div>
            <p class="text-sm font-bold uppercase tracking-[0.14em] text-white/80">Dla dorosłych</p>
            <h3 class="mt-3 font-display text-2xl font-extrabold leading-tight">Bezpłatna konsultacja z fizjoterapeutą</h3>
            <p class="mt-2 text-white/85">Zbadamy, zdiagnozujemy i dobierzemy odpowiednie leczenie.</p>
          </div>
          <a :href="site.phones.mobile.href" class="mt-6 inline-flex items-center gap-2 font-bold text-white underline-offset-4 hover:underline">
            {{ site.phones.mobile.label }} <ArrowRight class="size-4" aria-hidden="true" />
          </a>
        </li>
      </ol>
    </Container>
  </section>
</template>
