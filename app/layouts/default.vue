<script setup lang="ts">
import { organizationJsonLd, websiteJsonLd } from "#shared/seo";
import { absoluteUrl, site } from "#shared/site";

// Domyslne Open Graph / Twitter Card dla wszystkich stron (takze 404); podstrony nadpisuja tytul, opis i adres.
useSeoMeta({
  ogType: "website",
  ogLocale: site.locale,
  ogSiteName: site.name,
  ogImage: { url: absoluteUrl(site.ogImage.url), width: site.ogImage.width, height: site.ogImage.height, alt: site.ogImage.alt },
  twitterCard: "summary_large_image",
  twitterImage: absoluteUrl(site.ogImage.url),
});
useJsonLd("site", [organizationJsonLd(), websiteJsonLd()]);
</script>

<template>
  <div>
    <a
      href="#tresc"
      class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-brand focus:shadow-lift"
    >
      Przejdź do treści
    </a>
    <TopBar />
    <SiteHeader />
    <main id="tresc" tabindex="-1" class="focus:outline-none">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>
