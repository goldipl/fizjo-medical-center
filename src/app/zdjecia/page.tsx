import { Gallery } from "@/components/content/Gallery";
import { VideoEmbed } from "@/components/content/VideoEmbed";
import { PageHero } from "@/components/page/PageHero";
import { SocialButtons } from "@/components/social/SocialLinks";
import { Container, SectionHeading } from "@/components/ui";
import { galleryFilm, galleryGroups, galleryImages, pageMetadata } from "@/lib/content";

export const metadata = pageMetadata("zdjecia", "/zdjecia/");

export default function PhotosPage() {
  return (
    <>
      <PageHero
        eyebrow="Galeria"
        title="Wnętrza Centrum Medycznego"
        lead={`${galleryImages.length} zdjęć nowego, wyremontowanego lokalu przy ul. Wierzbickiej 90 – kliknij zdjęcie, aby je powiększyć.`}
        crumbs={[{ name: "Galeria", path: "/zdjecia/" }]}
      >
        <nav aria-label="Części galerii" className="mt-7">
          <ul className="flex flex-wrap gap-2">
            {galleryGroups.map((group) => (
              <li key={group.title}>
                <a
                  href={`#${group.slug}`}
                  className="block rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
                >
                  {group.title} <span className="text-white/60">({group.images.length})</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <Container className="space-y-14 py-12 sm:py-16">
        {galleryGroups.map((group) => (
          <section key={group.title} id={group.slug} aria-labelledby={`${group.slug}-tytul`} className="scroll-mt-28">
            <h2 id={`${group.slug}-tytul`} className="mb-5 text-2xl font-extrabold text-navy">
              {group.title}
            </h2>
            <Gallery images={group.images} />
          </section>
        ))}

        <section aria-labelledby="film-tytul" className="grid gap-10 rounded-4xl bg-paper p-6 sm:p-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <SectionHeading id="film-tytul" eyebrow="Film" title="Zobacz nasze Centrum na filmie" />
            <p className="mt-4 text-lg text-muted">Więcej zdjęć i aktualności publikujemy w mediach społecznościowych.</p>
            <SocialButtons className="mt-6" />
          </div>
          <VideoEmbed provider="youtube" id={galleryFilm} title="Centrum Medyczne FizjoMedica – film" />
        </section>
      </Container>
    </>
  );
}
