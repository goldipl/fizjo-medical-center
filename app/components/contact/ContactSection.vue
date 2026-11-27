<script setup lang="ts">
withDefaults(defineProps<{ id?: string }>(), { id: "kontakt" });
</script>

<template>
  <section :id="id" :aria-labelledby="`${id}-heading`" class="scroll-mt-24 bg-paper py-20 sm:py-24">
    <Container>
      <SectionHeading
        :id="`${id}-heading`"
        eyebrow="Kontakt"
        title="Umów wizytę w FizjoMedica"
        lead="Wizyty umawiamy telefonicznie – zadzwoń, a pomożemy dobrać termin i specjalistę. Rejestracja czynna od poniedziałku do piątku w godzinach 7:00–18:00."
      />
      <div class="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <div class="space-y-4">
          <ContactCards />
          <OpeningHours />
          <div class="rounded-2xl border border-line bg-white p-5">
            <h3 class="font-display text-lg font-bold text-navy">Jesteśmy w social mediach</h3>
            <SocialButtons class="mt-3" />
          </div>
        </div>
        <MapEmbed class="min-h-96 lg:min-h-full" />
      </div>
    </Container>
  </section>
</template>
