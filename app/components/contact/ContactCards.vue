<script setup lang="ts">
import { Mail, MapPin, Phone, Smartphone } from "@lucide/vue";
import { site } from "#shared/site";
</script>

<template>
  <div class="grid gap-3 sm:grid-cols-2">
    <ContactCard :href="site.phones.mobile.href" :icon="Smartphone" label="Tel. komórkowy">{{ site.phones.mobile.label }}</ContactCard>
    <ContactCard :href="site.phones.landline.href" :icon="Phone" label="Tel. stacjonarny">{{ site.phones.landline.label }}</ContactCard>
    <ContactCard :href="`mailto:${site.email}`" :icon="Mail" label="E-mail">{{ site.email }}</ContactCard>
    <ContactCard :href="site.maps.place" external :icon="MapPin" label="Adres">{{ site.address.street }}, {{ site.address.city }}</ContactCard>
  </div>
</template>
