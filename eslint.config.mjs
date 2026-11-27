// Konfiguracja generowana przez modul @nuxt/eslint (wymaga `nuxt prepare`, uruchamianego po `npm install`).
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
  {
    ignores: [".output/**", ".nuxt/**", "public/**", "dist/**"],
  },
  {
    rules: {
      // Opcjonalne propsy w defineProps<...>() maja celowo wartosc undefined.
      "vue/require-default-prop": "off",
    },
  },
);
