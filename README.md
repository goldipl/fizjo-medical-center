<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/brand/fizjomedica-logo-inverse.svg">
  <img src="public/brand/fizjomedica-logo.svg" alt="FizjoMedica Medical Center" width="340">
</picture>

# FizjoMedica Medical Center: Website

**The website of a physiotherapy and rehabilitation clinic in Radom, Poland.**<br>
Built with Next.js and exported to plain static HTML, so it runs on ordinary Apache hosting without Node.js.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Output](https://img.shields.io/badge/output-static_HTML-075a86)](#deployment)
[![Node](https://img.shields.io/badge/node-%E2%89%A520.9-5FA04E?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[**Production domain**](https://www.fizjomedica.radom.pl) · [Screenshots](#screenshots) · [Getting started](#getting-started) · [Polska wersja](README.pl.md)

<br>

<img src="docs/screenshots/home-hero.webp" alt="FizjoMedica home page: hero slider with call-to-action and key highlights" width="100%">

</div>

---

## Contents

- [About the project](#about-the-project)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [How it works](#how-it-works)
- [Getting started](#getting-started)
- [Deployment](#deployment)
- [Editing content](#editing-content)
- [Pages](#pages)
- [Project structure](#project-structure)
- [Credits](#credits)
- [License](#license)

## About the project

**Centrum Medyczne FizjoMedica** has provided physiotherapy and rehabilitation for infants, children and adults in Radom since 2012, under contracts with the Polish National Health Fund (NFZ) and LUX MED as well as privately.

This repository holds the 2027 rebuild of the clinic's website. It keeps all of the existing content and every public URL of the previous site, and adds a new visual identity derived from the clinic's logo. The site is written for patients, so all of its content is in Polish.

The rebuild had four goals:

- **Patients reach the clinic quickly.** The phone number, opening hours and address are one tap away on every page.
- **Treatments are easy to find and understand.** There's a searchable treatment catalogue and price list, plus detailed pages for specialist therapies.
- **Search engines see every page.** Each page is pre-rendered HTML with structured data, and links from the old site still work.
- **Hosting stays simple.** The output is a folder of static files uploaded over FTP, with no server runtime or database to maintain.

## Screenshots

### Home page

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/home-services.webp" alt="Services grid"><br><sub><b>Services:</b> twelve treatment areas, with links into the full offer</sub></td>
    <td width="50%"><img src="docs/screenshots/home-therapies.webp" alt="Specialist therapies"><br><sub><b>Specialist therapies:</b> shockwave, TR-Therapy and beauty treatments</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/home-team.webp" alt="Team preview carousel"><br><sub><b>Team:</b> NFZ physicians and a carousel of physiotherapists with specialisation tags</sub></td>
    <td><img src="docs/screenshots/home-why.webp" alt="Why choose us section"><br><sub><b>Why us:</b> the clinic's strengths and the free-consultation offer</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/mega-menu.webp" alt="Offer mega menu"><br><sub><b>Mega menu:</b> the whole offer, grouped into three categories</sub></td>
    <td><img src="docs/screenshots/home-contact.webp" alt="Contact section with click-to-load map"><br><sub><b>Contact:</b> phones, hours, social profiles and a map that loads only on click</sub></td>
  </tr>
</table>

### Subpages

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/offer.webp" alt="Offer page with treatment search"><br><sub><b>Offer:</b> treatment catalogue with instant search and a category sidebar</sub></td>
    <td width="50%"><img src="docs/screenshots/pricing.webp" alt="Price list with search"><br><sub><b>Price list:</b> searchable prices, grouped into categories</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/shockwave.webp" alt="Shockwave therapy page"><br><sub><b>Therapy page:</b> description, indications and prices for shockwave therapy</sub></td>
    <td><img src="docs/screenshots/beauty.webp" alt="Beauty treatments page"><br><sub><b>Beauty treatments:</b> hub for the face, massage and body-contouring pages</sub></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/team-profile.webp" alt="Physiotherapist profile page"><br><sub><b>Team profile:</b> bio, specialisations, plus related specialists</sub></td>
    <td><img src="docs/screenshots/gallery.webp" alt="Photo gallery"><br><sub><b>Gallery:</b> 35 photos in six groups, with a keyboard-friendly lightbox</sub></td>
  </tr>
</table>

### Mobile

<table>
  <tr>
    <td width="25%"><img src="docs/screenshots/mobile-home.webp" alt="Mobile home page"></td>
    <td width="25%"><img src="docs/screenshots/mobile-menu.webp" alt="Mobile navigation"></td>
    <td width="25%"><img src="docs/screenshots/mobile-offer.webp" alt="Mobile offer page"></td>
    <td width="25%"><img src="docs/screenshots/mobile-pricing.webp" alt="Mobile price list"></td>
  </tr>
  <tr>
    <td align="center"><sub>Home</sub></td>
    <td align="center"><sub>Navigation</sub></td>
    <td align="center"><sub>Offer</sub></td>
    <td align="center"><sub>Price list</sub></td>
  </tr>
</table>

<details>
<summary><b>Full-length home page</b> (click to expand)</summary>
<br>
<img src="docs/screenshots/home-full.webp" alt="The complete home page, top to bottom" width="100%">
</details>

## Features

### Design and UX
- A visual identity built from the clinic's logo, with a consistent navy and blue palette and red reserved for calls to action.
- A hero slider with progress indicators and pause, previous and next controls. Autoplay turns off when the visitor prefers reduced motion.
- A mega menu on desktop and a full-screen menu on mobile, both with direct call buttons.
- Instant, diacritic-insensitive search over the treatment catalogue and the price list. For example, typing `kregoslup` finds *kręgosłup*. Anchor links such as `/oferta/#krioterapia` open the matching treatment straight away.
- Team profiles suggest related specialists, ranked by shared specialisations.
- A photo gallery with a native `<dialog>` lightbox and arrow-key navigation.

### SEO
- Every page is pre-rendered static HTML, with a correct heading hierarchy, `lang="pl"` and canonical URLs.
- Each page has a unique title and description from `content/meta.json`, plus Open Graph and Twitter Card tags with a branded share image.
- **schema.org structured data (JSON-LD)**: `MedicalClinic` and `Physiotherapy` (address, geo, hours, phones, services, social profiles), `WebSite`, `BreadcrumbList`, `ProfilePage` and `Person` for team members, `MedicalWebPage`, `FAQPage`, and `OfferCatalog` for the price list.
- `sitemap.xml` (including image entries), `robots.txt` and `manifest.webmanifest`.
- Every URL from the previous site still works. Legacy `.html` addresses redirect with **301** to their new equivalents.

### Performance
- Responsive WebP images at 480, 960 and 1600 px, generated at build time and served through a custom `next/image` loader.
- Fonts are downloaded at build time and served from the site's own domain, so no requests go to Google Fonts.
- Minimal client-side JavaScript: only seven small interactive components (the slider, menu, carousel, search, gallery, map and video) run in the browser. Everything else is static HTML.
- Gzip compression and long-lived immutable caching for hashed assets, both configured in `.htaccess`.

### Privacy
- Google Maps and YouTube or Facebook videos load only after the visitor clicks, so no third-party requests happen on page load.
- The site sets no analytics or marketing cookies.

### Accessibility
- A "skip to content" link, visible focus styles and WCAG AA colour contrast.
- Semantic landmarks, ARIA labels on icon-only controls, and descriptive alt text.
- Keyboard support: all controls are native buttons, <kbd>Esc</kbd> closes the menus and the lightbox, and the arrow keys move through gallery photos.

## Tech stack

| Area | Technology |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org/) (App Router, `output: "export"`) |
| UI | [React 19](https://react.dev/) (Server Components by default) |
| Language | [TypeScript 6](https://www.typescriptlang.org/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/), with design tokens in `src/app/globals.css` |
| Icons | [Lucide](https://lucide.dev/) |
| Fonts | Inter (body) and Plus Jakarta Sans (headings), self-hosted through `next/font` |
| Images | [sharp](https://sharp.pixelplumbing.com/) to generate WebP, plus a custom `next/image` loader |
| Quality | ESLint 9 (`eslint-config-next`) and `tsc --noEmit` |
| Hosting | Any Apache server: static files plus `.htaccess` |

## How it works

```mermaid
flowchart LR
    A["content/*.json<br/>texts, prices, team"] --> C
    B["public/assets<br/>original JPG / PNG"] -->|"optimize-images.mjs<br/>(sharp)"| D["public/_img<br/>WebP 480 / 960 / 1600"]
    D --> C["next build<br/>static export"]
    C -->|"fix-prefetch.mjs"| E["out/<br/>static site"]
    E -->|"FTP upload"| F["Apache hosting<br/>+ .htaccess"]
```

- **Content as data.** Texts, treatments, prices, team bios, the FAQ and the gallery live in JSON files in `content/`. Pages and components read them at build time through `src/lib/content.ts`, so editing content doesn't require touching JSX.
- **Image pipeline.** `scripts/optimize-images.mjs` converts every photo in `public/assets/` to WebP at three widths. It is incremental, so only new or changed files are processed. It also trims the white margins baked into older gallery and team photos. `src/lib/image-loader.ts` maps `/assets/x.jpg` to the generated variants.
- **Prefetch fix.** The static export writes route prefetch data into nested folders, but the client requests it as flat file names. `scripts/fix-prefetch.mjs` flattens those folders after the build, so static hosting doesn't return 404s for prefetch requests.
- **Production-like preview.** `scripts/serve.mjs` serves `out/` the way the Apache configuration does, with directory indexes, `404.html`, gzip and matching cache headers.
- **Brand assets.** `scripts/generate-brand.mjs` derives the inverse logo, the emblem, the favicons, the app icons and the 1200×630 Open Graph image from the master SVG logo.

## Getting started

**Requirements:** Node.js 20.9 or newer.

```bash
git clone https://github.com/goldipl/fizjo-medical-center.git
cd fizjo-medical-center
npm install
npm run dev
```

Then open <http://localhost:3000>.

| Script | Description |
| --- | --- |
| `npm run dev` | Generates WebP images, then starts the development server |
| `npm run build` | Generates images, builds the static site into `out/` and applies the prefetch fix |
| `npm run preview` | Serves `out/` locally the way production hosting does (set another port with `PORT=4000`) |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Runs the TypeScript type checker |
| `npm run images` | Runs only the WebP image generation |
| `npm run brand` | Regenerates the brand assets from the master logo (needed only after a logo change) |

> `public/_img/` is generated automatically and is not tracked in Git.

## Deployment

1. Run `npm run build`.
2. Upload the **contents** of `out/` to the web root of the server, for example over FTP. Include the hidden `.htaccess` file.

The `.htaccess` file (source: `public/.htaccess`) does the following:

- forces **HTTPS** and the **www** host
- sends **301 redirects** from legacy `.html` addresses and old team-member URLs
- enables gzip **compression** and sets **cache headers** (immutable for hashed `/_next/static/` assets)
- adds **security headers**: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` and `Permissions-Policy`
- serves a custom **404** page

> HSTS is deliberately commented out. Enable it only once the SSL certificate is permanently maintained.

## Editing content

| What | Where |
| --- | --- |
| Phone numbers, e-mail, address, opening hours, map, social media links | `src/lib/site.ts` |
| Main navigation, the "Offer" mega menu, footer links | `src/lib/navigation.ts` |
| SEO titles and descriptions for every page | `content/meta.json` |
| Treatment catalogue (descriptions, categories, summaries) | `content/offer.json` |
| Price list | `content/pricing.json` |
| Team bios, photos and specialisations | `content/team.json` |
| Beauty treatments | `content/beauty.json`, `twarz.json`, `masaze-relaksacyjne.json`, `modelowanie-sylwetki.json` |
| Shockwave therapy and TR-Therapy pages | `content/falauderzeniowa.json`, `content/trtherapy.json` |
| Gallery (photo groups, video) | `content/gallery.json` |
| FAQ | `content/faq.json` |
| Home page sections | `src/components/home/` |
| Colours, fonts, typography | `src/app/globals.css` |
| Photos | `public/assets/` |

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, services, therapies, about, why us, team, social media, gallery, process, contact |
| `/oferta/` | Full treatment catalogue with search |
| `/falauderzeniowa/` | Shockwave therapy |
| `/trtherapy/` | TR-Therapy (targeted radiofrequency therapy) |
| `/zabiegi-upiekszajace/` | Beauty treatments overview |
| `/twarz/` · `/masaze-relaksacyjne/` · `/modelowanie-sylwetki/` | Face treatments · relaxation massages · body contouring |
| `/zespol/` | Team: physicians and physiotherapists |
| `/[slug]/` | Individual profiles for the 15 physiotherapists (for example `/marcin-drewin/`) |
| `/cennik/` | Price list with search |
| `/dla-pacjenta/` | Patient information: booking, NFZ, LUX MED or private visits, preparing for a visit, FAQ |
| `/zdjecia/` | Photo gallery |
| `/kontakt/` | Contact details and directions |
| `/polityka-prywatnosci/` | Privacy policy |

## Project structure

```
.
├── content/              # Site content as JSON (offer, prices, team, FAQ, gallery, SEO meta)
├── docs/screenshots/     # Images used in this README
├── public/
│   ├── assets/           # Original photos and downloadable files
│   ├── brand/            # Logo variants and app icons
│   ├── og/               # Open Graph share image
│   └── .htaccess         # Apache configuration (redirects, caching, security headers)
├── scripts/
│   ├── optimize-images.mjs   # JPG/PNG → responsive WebP
│   ├── generate-brand.mjs    # Logo → favicons, icons, OG image
│   ├── fix-prefetch.mjs      # Post-build fix for static prefetch files
│   └── serve.mjs             # Production-like local preview of out/
└── src/
    ├── app/              # App Router pages, metadata, sitemap, robots, manifest
    ├── components/       # Layout, home sections, content blocks, contact, team, social
    └── lib/              # Site config, navigation, content loading, SEO (JSON-LD), image loader
```

## Credits

Design and development by **[mgodlewskidev.pl](https://mgodlewskidev.pl/)**.

The source code is published for portfolio purposes. All content, photos, the logo and other brand assets belong to **Centrum Medyczne FizjoMedica s.c.** and may not be reused without permission.

## License

**View only. All rights reserved.** This repository is public so the project can be reviewed as part of a portfolio. It is not open source. Copying, reproducing, distributing, modifying, deploying or using the code, design or content in any other project, including for AI training, is prohibited without prior written permission. See [LICENSE](LICENSE) for the full terms.
