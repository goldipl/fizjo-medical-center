<script setup lang="ts">
import { massagePage } from "#shared/content";

usePageSeo("masaze-relaksacyjne", "/masaze-relaksacyjne/");
</script>

<template>
  <TreatmentPageView
    :page="massagePage"
    current="/masaze-relaksacyjne/"
    title="Masaże relaksacyjne"
    lead="Relaksacyjny masaż ciała, balijski masaż całego ciała, rytuał gorącymi kamieniami, Lekkie nogi oraz Maternity – masaż dla kobiet w ciąży i karmiących piersią."
  />
</template>
