import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container, SectionHeading } from "../ui";

const therapies = [
  {
    title: "Fala uderzeniowa",
    href: "/falauderzeniowa/",
    image: "/assets/img/impactis-m-aparat-do-terapii-fala-uderzeniowa-1.jpg",
    alt: "Aparat do terapii falą uderzeniową",
    text: "Gdy klasyczna fizykoterapia nie przynosi efektów. Fala działa przeciwbólowo, poprawia przepływ krwi i stymuluje regenerację tkanek – często wystarczy kilka zabiegów.",
    points: ["Ostroga piętowa i zapalenie powięzi podeszwowej", "Łokieć tenisisty i łokieć golfisty", "Zwapnienia i bóle stawu barkowego"],
  },
  {
    title: "TR-Therapy",
    href: "/trtherapy/",
    image: "/assets/img/trtherapy/btl-aplikator.jpg",
    alt: "Aplikator urządzenia BTL-6000 TR-Therapy",
    text: "BTL-6000 TR-Therapy przenosi fale o częstotliwości radiowej przez tkanki, wywołując ich selektywne przegrzanie. Efekty terapii zostały potwierdzone naukowo.",
    points: ["Natychmiastowa ulga w bólu", "Rozluźnienie mięśni i redukcja obrzęków", "Przyspieszona regeneracja tkanek"],
  },
  {
    title: "Zabiegi upiększające",
    href: "/zabiegi-upiekszajace/",
    image: "/assets/img/spa/spa01.jpg",
    alt: "Zabieg na twarz w SPA Centrum FizjoMedica",
    // zdjecie ma wtopiona ramke - lekkie powiekszenie ja ukrywa
    zoom: true,
    text: "Zabiegi na twarz i ciało oraz masaże relaksacyjne w naszym SPA – wykonywane przez fizjoterapeutów z wiedzą o pracy z tkankami miękkimi.",
    points: ["Oxybrazja, masaż Kobido, TR-Beauty", "Masaż balijski i rytuał gorącymi kamieniami", "Bańka chińska i fala uderzeniowa na cellulit"],
  },
];

export function Therapies() {
  return (
    <section aria-labelledby="terapie-heading" className="bg-paper py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="terapie-heading"
          align="center"
          eyebrow="Nowoczesne terapie"
          title="Specjalistyczne metody leczenia"
          lead="Poza klasyczną fizjoterapią korzystamy z nowoczesnych urządzeń – m.in. do terapii falą uderzeniową i terapii radiofalowej."
        />
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {therapies.map((t) => (
            <li key={t.href}>
              <Link
                href={t.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <span className="relative block aspect-16/10 overflow-hidden bg-tint">
                  <Image
                    src={t.image}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1024px) 400px, 100vw"
                    className={cn(
                      "object-cover transition-transform duration-700",
                      "zoom" in t ? "scale-106 group-hover:scale-110" : "group-hover:scale-105",
                    )}
                  />
                </span>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-extrabold text-navy">{t.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{t.text}</p>
                  <ul className="mt-5 space-y-2.5">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.95rem] text-ink">
                        <Check className="mt-0.5 size-5 shrink-0 text-leaf" aria-hidden="true" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center gap-1.5 pt-6 font-semibold text-brand">
                    Szczegóły terapii
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
