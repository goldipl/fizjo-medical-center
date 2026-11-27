import { Baby, BadgeCheck, House, ShieldCheck, type LucideIcon } from "lucide-react";
import { Container, IconBadge } from "../ui";
import { HeroSlider, type HeroSlide } from "./HeroSlider";

// Slajdy hero. Pierwszy slajd zawiera naglowek H1 strony.
// Zdjecia: najlepiej min. 1000 px szerokosci (zajmuja polowe ekranu).
const slides: HeroSlide[] = [
  {
    eyebrow: "Centrum Medyczne FizjoMedica · Radom",
    title: "Fizjoterapia i rehabilitacja",
    accent: "w Radomiu",
    text: "Rehabilitacja niemowląt, dzieci i dorosłych – w ramach NFZ, LUX MED i prywatnie. Doświadczony zespół i indywidualne podejście.",
    cta: { label: "Zobacz ofertę", href: "/oferta/" },
    image: { src: "/assets/img/face01.jpg", alt: "Fizjoterapeuta podczas terapii czaszkowo-krzyżowej", position: "50% 35%" },
  },
  {
    eyebrow: "Nowoczesne terapie",
    title: "Fala uderzeniowa – skuteczne leczenie bólu",
    text: "Nieinwazyjna terapia m.in. ostrogi piętowej, łokcia tenisisty i zwapnień w obrębie barku.",
    cta: { label: "Poznaj terapię", href: "/falauderzeniowa/" },
    image: { src: "/assets/img/hero/fala-uderzeniowa.jpg", alt: "Zabieg falą uderzeniową w okolicy barku", position: "40% 50%" },
  },
  {
    eyebrow: "Masaże",
    title: "Masaże lecznicze i relaksacyjne",
    text: "Masaż częściowy i całego ciała, drenaż limfatyczny oraz masaże, które redukują napięcie i stres.",
    cta: { label: "Zobacz masaże", href: "/masaze-relaksacyjne/" },
    image: { src: "/assets/img/spa/massage01.jpg", alt: "Masaż pleców w gabinecie FizjoMedica", position: "60% 50%" },
  },
  {
    eyebrow: "Zabiegi upiększające",
    title: "Nowoczesne zabiegi na twarz",
    text: "Oxybrazja, masaż Kobido i TR-Beauty – profesjonalna pielęgnacja, która przywraca skórze blask.",
    cta: { label: "Zobacz zabiegi", href: "/twarz/" },
    image: { src: "/assets/img/spa/trbeauty-twarz.jpg", alt: "Zabieg TR-Beauty na twarz", position: "35% 50%" },
  },
];

export function Hero() {
  return <HeroSlider slides={slides} />;
}

const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ShieldCheck, title: "Umowy z NFZ i LUX MED", text: "Świadczenia w ramach umów oraz prywatnie" },
  { icon: BadgeCheck, title: "Bezpłatna konsultacja", text: "Badanie i dobór zabiegów dla dorosłych" },
  { icon: Baby, title: "Dzieci i dorośli", text: "Rehabilitacja niemowląt, dzieci i dorosłych" },
  { icon: House, title: "Rehabilitacja domowa", text: "Fizjoterapeuta z dojazdem do pacjenta" },
];

// Pasek atutow: biala karta nachodzaca na dolna krawedz hero (laczy granatowe hero z jasna trescia).
// Wielkosc zakladki musi pasowac do dolnego odstepu w HeroSlider (pb-16 / sm:pb-20 / lg:pb-38).
// Linie miedzy kafelkami = tlo karty przeswitujace przez gap-px, wiec dzialaja w kazdym ukladzie siatki.
export function Highlights() {
  return (
    <section aria-label="Najważniejsze informacje" className="relative z-10">
      <Container>
        <ul className="-mt-8 grid gap-px overflow-hidden rounded-3xl bg-line shadow-lift ring-1 ring-line sm:-mt-10 sm:grid-cols-2 lg:-mt-14 xl:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 bg-white p-5 sm:p-6">
              <IconBadge>
                <Icon className="size-6" strokeWidth={1.75} />
              </IconBadge>
              <div className="min-w-0">
                <p className="font-display font-bold leading-tight text-navy">{title}</p>
                <p className="mt-1 text-sm leading-snug text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
