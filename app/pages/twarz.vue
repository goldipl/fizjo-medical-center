<script setup lang="ts">
import { facePage } from "#shared/content";

usePageSeo("twarz", "/twarz/");
</script>

<template>
  <TreatmentPageView
    :page="facePage"
    current="/twarz/"
    title="Zabiegi na twarz"
    lead="Oxybrazja wodno-tlenowa OXY-O2, zabieg przeciwzmarszczkowy AgeWell, termolifting TR-Beauty oraz japoński masaż Kobido i Korugi."
  />
</template>
