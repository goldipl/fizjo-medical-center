# Centrum Medyczne FizjoMedica – strona internetowa (wersja 2027)

> 🇬🇧 [English version](README.md)

Nowa strona Centrum Medycznego FizjoMedica w Radomiu, zbudowana na bazie projektu `STRONA_FIZJOMEDICA_RADOM`
(ta sama treść i te same adresy podstron) z nową identyfikacją wizualną opartą na logo `FizjoMedica_logo.svg`.

**Technologia:** Next.js 16 (App Router), React 19, TypeScript 6, Tailwind CSS 4.
Strona jest eksportowana do statycznych plików HTML – działa na zwykłym hostingu (Apache) bez Node.js.

## Praca lokalna

Wymagany Node.js 20.9 lub nowszy.

```bash
npm install
npm run dev        # http://localhost:3000 (tryb deweloperski)
npm run build      # gotowa strona w katalogu out/
npm run preview    # podgląd zbudowanej strony z out/ (gzip, 404.html – jak na hostingu)
npm run lint       # ESLint
npm run typecheck  # TypeScript
```

`npm run dev` i `npm run build` automatycznie generują wersje WebP zdjęć (`public/_img/`, katalog nie trafia do repozytorium).

## Publikacja

1. `npm run build`
2. Wgraj **zawartość** katalogu `out/` do katalogu głównego strony na serwerze (np. przez FTP),
   razem z ukrytym plikiem `.htaccess`.

`.htaccess` (źródło: `public/.htaccess`) wymusza HTTPS i www, przekierowuje stare adresy `.html`,
włącza kompresję, nagłówki cache i nagłówki bezpieczeństwa. Reguła HSTS jest celowo zakomentowana –
włącz ją dopiero, gdy certyfikat SSL jest utrzymywany na stałe.

## Gdzie co zmieniać

| Co | Gdzie |
| --- | --- |
| Telefony, e-mail, adres, godziny, mapa, **linki do Facebooka i Instagrama** | `src/lib/site.ts` |
| Menu główne, menu „Oferta”, linki w stopce | `src/lib/navigation.ts` |
| Tytuły i opisy SEO wszystkich podstron | `content/meta.json` |
| Oferta (opisy zabiegów, kategorie, streszczenia) | `content/offer.json` |
| Cennik | `content/pricing.json` |
| Zespół: biogramy, zdjęcia, specjalizacje | `content/team.json` |
| Zabiegi upiększające | `content/beauty.json`, `content/twarz.json`, `content/masaze-relaksacyjne.json`, `content/modelowanie-sylwetki.json` |
| Fala uderzeniowa, TR-Therapy | `content/falauderzeniowa.json`, `content/trtherapy.json` |
| Galeria (grupy zdjęć, film) | `content/gallery.json` |
| Pytania i odpowiedzi (FAQ) | `content/faq.json` |
| Sekcje strony głównej | `src/components/home/` |
| Sekcja social media na stronie głównej | `src/components/social/SocialSection.tsx` |
| Polityka prywatności | `src/app/polityka-prywatnosci/page.tsx` |
| Kolory, fonty, style treści | `src/app/globals.css` |
| Zdjęcia | `public/assets/` |

## Logo i zasoby marki

Źródłem jest `FizjoMedica_logo.svg` w katalogu głównym. `npm run brand` generuje z niego:
logo w wersji na ciemne tło, emblemat, favicony (`src/app/favicon.ico`, `icon.svg`, `apple-icon.png`),
ikony aplikacji (`public/brand/`) i obraz udostępniania w social media (`public/og/fizjomedica-og.jpg`).
Wygenerowane pliki są częścią projektu – skrypt uruchom ponownie tylko po zmianie logo.

## SEO i standardy

- Statyczny HTML każdej podstrony, poprawna hierarchia nagłówków, `lang="pl"`, adresy kanoniczne.
- Unikalne tytuły i opisy, Open Graph i Twitter Card z obrazem udostępniania.
- Dane strukturalne schema.org (JSON-LD): `MedicalClinic` + `Physiotherapy` (adres, geolokalizacja, godziny,
  telefony, usługi, profile społecznościowe), `WebSite`, `BreadcrumbList`, `ProfilePage`/`Person` dla zespołu,
  `MedicalWebPage`, `FAQPage`, `OfferCatalog` (cennik).
- `sitemap.xml` (z obrazami), `robots.txt`, `manifest.webmanifest`.
- Zachowane dotychczasowe adresy podstron i przekierowania 301 ze starych adresów `.html`.
- Wydajność: zoptymalizowane obrazy WebP, fonty serwowane z własnego serwera, minimum JavaScriptu.
- Prywatność: mapa Google i filmy YouTube ładują się dopiero po kliknięciu;
  strona nie używa cookies analitycznych ani marketingowych.
- Dostępność: link „Przejdź do treści”, widoczny fokus, kontrast zgodny z WCAG AA, opisy alternatywne.

## Social media

Profile ustawione w `src/lib/site.ts` są wyświetlane w: górnym pasku, rozwijanym menu na telefonie,
na stronie głównej (karta w sekcji powitalnej i osobna sekcja z postami z Facebooka i zdjęciami),
w sekcji kontaktu, na podstronach (karta „Umów wizytę”), na stronie kontaktu, w galerii, w stopce
oraz w danych strukturalnych (`sameAs`).

## Do weryfikacji przed publikacją

- [ ] **Polityka prywatności** to tekst wzorcowy – do sprawdzenia przez administratora danych
      (np. czy wyznaczono Inspektora Ochrony Danych).
- [ ] Nowe teksty: **FAQ** (`content/faq.json`), strona **Dla pacjenta**, streszczenia zabiegów w ofercie
      i specjalizacje przy osobach z zespołu (opracowane na podstawie dotychczasowych treści).
- [ ] Ważność certyfikatu ISO (Polska Akademia Jakości, nr 3499/12/2022/ZSZ/C) prezentowanego w sekcji „O nas”.
- [ ] Numer stacjonarny wyświetlany jako **48 389 31 75** (na starej stronie: „+48 389 31 75” – brakowało
      numeru kierunkowego; link `tel:+48483893175` bez zmian).
- [ ] Godziny w weekend oznaczone jako „nieczynne”.
- [ ] Treści na stronie placówki leczniczej powinny mieć charakter informacyjny, nie reklamowy
      (art. 14 ustawy o działalności leczniczej) – warto mieć to na uwadze przy kolejnych zmianach.

## Struktura projektu

```
content/            treści (JSON)
public/             zdjęcia, pliki do pobrania, .htaccess, zasoby marki
scripts/            obrazy WebP, zasoby marki, poprawka prefetchu, serwer podglądu
src/app/            strony (App Router), metadane, sitemap, robots, manifest
src/components/     komponenty: układ, sekcje strony głównej, treści, kontakt, social media
src/lib/            dane strony, nawigacja, ładowanie treści, SEO (JSON-LD)
```

Projekt i realizacja: [mgodlewskidev.pl](https://mgodlewskidev.pl/)

## Licencja

**Wyłącznie do podglądu. Wszelkie prawa zastrzeżone.** Repozytorium jest publiczne tylko po to, żeby można było obejrzeć projekt w ramach portfolio – nie jest to projekt open source. Bez uprzedniej pisemnej zgody zabrania się kopiowania, powielania, rozpowszechniania, modyfikowania i wdrażania projektu oraz wykorzystywania kodu, wyglądu lub treści w innych projektach (także do trenowania AI). Pełne warunki: [LICENSE](LICENSE).
