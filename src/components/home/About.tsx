import Image from "next/image";
import { galleryImage, offerSections, physicians, physiotherapists } from "@/lib/content";
import { site } from "@/lib/site";
import { plural } from "@/lib/utils";
import { Container, SectionHeading } from "../ui";

export function About() {
  const building = galleryImage(2);
  const room = galleryImage(20);
  const stats = [
    { value: physiotherapists.length, label: plural(physiotherapists.length, "magister fizjoterapii", "magistrów fizjoterapii", "magistrów fizjoterapii") },
    { value: physicians.length, label: plural(physicians.length, "lekarz specjalista", "lekarzy specjalistów", "lekarzy specjalistów") },
    { value: offerSections.length, label: plural(offerSections.length, "metoda terapii", "metody terapii", "metod terapii") },
  ];

  return (
    <section id="o-nas" aria-labelledby="o-nas-heading" className="scroll-mt-24 py-20 sm:py-24">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative pb-12 pr-6 sm:pr-10">
          <div className="overflow-hidden rounded-4xl shadow-lift">
            <Image
              src={building.src}
              alt="Budynek Centrum Medycznego FizjoMedica przy ul. Wierzbickiej 90 w Radomiu"
              width={640}
              height={430}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="aspect-4/3 w-full object-cover"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-[48%] overflow-hidden rounded-3xl border-4 border-white shadow-lift">
            <Image src={room.src} alt="Gabinet fizykoterapii" width={640} height={430} sizes="280px" className="aspect-4/3 w-full object-cover" />
          </div>
          <div className="absolute -left-3 top-6 rounded-2xl bg-white p-4 shadow-lift sm:-left-6 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">Działamy od</p>
            <p className="font-display text-4xl font-extrabold text-brand">{site.foundingYear}</p>
          </div>
        </div>

        <div>
          <SectionHeading id="o-nas-heading" eyebrow="O nas" title="Nowoczesne centrum rehabilitacji z indywidualnym podejściem" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Centrum Medyczne FizjoMedica to nowoczesny kompleks medyczny świadczący szeroki zakres usług medycznych w ramach umów z NFZ
              i Grupą LUX&nbsp;MED oraz komercyjnie, dostosowanych indywidualnie do każdego pacjenta.
            </p>
            <p>
              Ideą przychodni jest kompleksowość i najwyższa jakość wykonywanych usług. Najważniejszym punktem terapii jest celowość, czyli
              cel, jaki pacjent chce osiągnąć. Wyznaczamy szczeble leczenia, po których będziemy się wspinać aż do osiągnięcia zamierzonego
              celu.
            </p>
            <p>
              Nasi specjaliści stawiają na rozwój. Ukończyli uniwersytety medyczne i ciągle pogłębiają swoją wiedzę, odbywają specjalistyczne
              kursy, po to, by pacjent leczący się w naszym Centrum mógł korzystać z nowoczesnych terapii dających najlepsze rezultaty.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-line bg-paper p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-3xl font-extrabold text-navy sm:text-4xl">{s.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-muted" aria-hidden="true">
                    {s.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
              <div className="flex shrink-0 items-center gap-5">
                <Image src="/assets/img/nfz-logo.png" alt="Narodowy Fundusz Zdrowia" width={236} height={94} sizes="120px" className="h-10 w-auto" />
                <span className="h-8 w-px bg-line" aria-hidden="true" />
                <Image src="/assets/img/luxmed-logo.png" alt="Grupa LUX MED" width={640} height={213} sizes="120px" className="h-10 w-auto" />
              </div>
              <p className="text-sm font-semibold leading-snug text-navy">Współpracujemy z Narodowym Funduszem Zdrowia oraz Grupą LUX&nbsp;MED</p>
            </div>
            <div className="flex items-center gap-4 p-5">
              <Image
                src="/assets/img/CERT_PAJ.jpg"
                alt="Certyfikat Polskiej Akademii Jakości: PN-EN ISO 9001:2015 i PN-ISO 45001:2018"
                width={438}
                height={209}
                sizes="120px"
                className="h-12 w-auto"
              />
              <p className="text-sm font-semibold leading-snug text-navy">Certyfikowany system zarządzania ISO 9001 i ISO 45001</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
