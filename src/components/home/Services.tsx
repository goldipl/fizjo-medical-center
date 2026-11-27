import { Activity, ArrowRight, Baby, Bandage, Flower2, Hand, HandHeart, HeartPulse, House, Radio, Smile, Waves, Zap } from "lucide-react";
import Link from "next/link";
import { offerSections } from "@/lib/content";
import { ButtonLink, Container, IconBadge, SectionHeading } from "../ui";

const services = [
  {
    icon: Activity,
    title: "Kinezyterapia",
    text: "Indywidualne ćwiczenia z fizjoterapeutą, metoda PNF i ćwiczenia korekcyjne dobrane do celu terapii.",
    href: "/oferta/#kinezyterapia",
  },
  {
    icon: Hand,
    title: "Terapia manualna",
    text: "Metoda Ackermanna, terapia tkanek głębokich i punktów spustowych, FDM oraz narzędziowa terapia IASTM.",
    href: "/oferta/#terapia-manualna",
  },
  {
    icon: Zap,
    title: "Fizykoterapia",
    text: "Elektroterapia, magnetoterapia, laser, ultradźwięki, krioterapia, hydroterapia i światłolecznictwo.",
    href: "/oferta/#fizykoterapia",
  },
  {
    icon: Waves,
    title: "Fala uderzeniowa",
    text: "Nieinwazyjne leczenie m.in. ostrogi piętowej, łokcia tenisisty i zwapnień w obrębie barku.",
    href: "/falauderzeniowa/",
  },
  {
    icon: Radio,
    title: "TR-Therapy",
    text: "Terapia radiofalowa: ulga w bólu, rozluźnienie mięśni, mniejszy obrzęk i szybsza regeneracja tkanek.",
    href: "/trtherapy/",
  },
  {
    icon: HandHeart,
    title: "Masaż leczniczy",
    text: "Masaż częściowy i całego ciała, drenaż limfatyczny oraz masaż terapeutyczny twarzy.",
    href: "/oferta/#masaz-leczniczy",
  },
  {
    icon: Baby,
    title: "Fizjoterapia dzieci",
    text: "Ocena neurorozwojowa niemowląt, terapia wad postawy i skolioz, terapia neurotaktylna.",
    href: "/cennik/#pediatria",
  },
  {
    icon: HeartPulse,
    title: "Uroginekologia",
    text: "Terapia rozejścia mięśnia prostego brzucha i nietrzymania moczu, opieka w ciąży i po porodzie.",
    href: "/cennik/#uroginekologia",
  },
  {
    icon: Bandage,
    title: "ScarWork – praca z blizną",
    text: "Terapia blizn małych, średnich i dużych – np. po cesarskim cięciu.",
    href: "/cennik/#scarwork",
  },
  {
    icon: Smile,
    title: "Bruksizm i stawy skroniowo-żuchwowe",
    text: "Terapia dolegliwości stawu skroniowo-żuchwowego, napięć mięśni i zgrzytania zębami.",
    href: "/cennik/#terapia-indywidualna",
  },
  {
    icon: House,
    title: "Rehabilitacja domowa",
    text: "Fizjoterapeuta przyjedzie do pacjenta i dobierze leczenie usprawniające lub masaż.",
    href: "/oferta/#rehabilitacja-domowa",
  },
  {
    icon: Flower2,
    title: "Zabiegi upiększające",
    text: "Zabiegi na twarz, masaże relaksacyjne i modelowanie sylwetki w naszym SPA.",
    href: "/zabiegi-upiekszajace/",
  },
];

const more = ["terapia-czaszkowo-krzyzowa-tck", "kinesiology-taping", "gimnastyka-mozgu-metoda-dennisona", "masaz-niemowlat", "masaz-kobiet-w-ciazy", "krioterapia", "laseroterapia"]
  .map((id) => offerSections.find((s) => s.id === id))
  .filter((s) => s !== undefined);

export function Services() {
  return (
    <section aria-labelledby="uslugi-heading" className="py-20 sm:py-24">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="uslugi-heading"
            eyebrow="Zakres usług"
            title="W czym możemy pomóc?"
            lead="Od ćwiczeń leczniczych i fizykoterapii, przez terapię manualną, po nowoczesne metody, takie jak fala uderzeniowa i TR-Therapy."
            className="max-w-2xl"
          />
          <ButtonLink href="/cennik/" variant="outline">
            Sprawdź cennik <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {services.map(({ icon: Icon, title, text, href }) => (
            <li key={title}>
              {/* Na telefonie karta jest pozioma i zwarta, od sm - pionowa */}
              <Link
                href={href}
                className="group relative flex h-full gap-4 overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[0_1px_2px_rgb(6_47_72/0.04)] transition duration-300 hover:border-brand/30 hover:shadow-soft sm:flex-col sm:gap-0 sm:p-6"
              >
                {/* Cienka linia w kolorze marki u gory karty, pojawia sie po najechaniu */}
                <span
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <IconBadge className="transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:ring-brand">
                  <Icon className="size-6" strokeWidth={1.75} />
                </IconBadge>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="font-display text-lg font-bold leading-snug text-navy transition-colors group-hover:text-brand sm:mt-5">{title}</h3>
                  <p className="mt-1.5 flex-1 text-[0.95rem] leading-relaxed text-muted sm:mt-2">{text}</p>
                  <span className="mt-5 hidden items-center justify-between border-t border-line pt-4 text-sm font-semibold text-brand sm:flex">
                    Dowiedz się więcej
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-5 rounded-2xl border border-line bg-paper p-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-display font-bold text-navy">Również w naszej ofercie:</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {more.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/oferta/#${s.id}`}
                    className="block rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-navy transition hover:border-brand hover:text-brand"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/oferta/" variant="brand" className="shrink-0">
            Pełna oferta <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
