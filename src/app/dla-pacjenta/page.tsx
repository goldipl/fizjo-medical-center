import {
  Accessibility,
  Armchair,
  ArrowRight,
  Bus,
  ChevronDown,
  CircleParking,
  ClipboardList,
  Clock,
  ExternalLink,
  FileText,
  House,
  IdCard,
  MapPin,
  Phone,
  Scale,
  Shirt,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { CtaBanner } from "@/components/page/CtaBanner";
import { PageHero } from "@/components/page/PageHero";
import { Container, IconBadge, SectionHeading } from "@/components/ui";
import { documentationFees, faq, pageMetadata, physicians } from "@/lib/content";
import { faqJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata("dla-pacjenta", "/dla-pacjenta/");

const prepare = [
  { icon: IdCard, title: "Dokument tożsamości", text: "Potrzebny do rejestracji i założenia dokumentacji medycznej." },
  { icon: FileText, title: "Skierowanie", text: "Wymagane przy świadczeniach w ramach umowy z NFZ." },
  { icon: ClipboardList, title: "Wyniki badań", text: "Dokumentacja związana z dolegliwością, np. opisy RTG, USG, rezonansu, wypisy ze szpitala." },
  { icon: Shirt, title: "Wygodny strój", text: "Przyda się podczas badania i zajęć ruchowych z fizjoterapeutą." },
];

const amenities = [
  { icon: Accessibility, text: "Lokal przystosowany dla osób niepełnosprawnych" },
  { icon: Armchair, text: "Szatnie, łazienki i aneks wypoczynkowy dla pacjentów" },
  { icon: CircleParking, text: "Duży parking przy budynku" },
  { icon: Bus, text: "Przystanki autobusowe kilkadziesiąt metrów od przychodni" },
  { icon: House, text: "Rehabilitacja z dojazdem do domu pacjenta" },
];

export default function PatientInfoPage() {
  return (
    <>
      <PageHero
        eyebrow="Dla pacjenta"
        title="Informacje dla pacjenta"
        lead={"Jak umówić wizytę w ramach NFZ, LUX MED lub prywatnie, jak się przygotować i gdzie szukać informacji o prawach pacjenta."}
        crumbs={[{ name: "Dla pacjenta", path: "/dla-pacjenta/" }]}
      />

      <Container className="space-y-20 py-12 sm:py-16">
        {/* Rejestracja */}
        <section aria-labelledby="rejestracja-tytul">
          <SectionHeading id="rejestracja-tytul" eyebrow="Rejestracja" title="Jak umówić wizytę?" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-6">
              <IconBadge>
                <Phone className="size-6" />
              </IconBadge>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">Telefonicznie</h3>
              <p className="mt-2 text-muted">Najszybszy sposób na ustalenie terminu.</p>
              <p className="mt-4 space-y-1">
                <a href={site.phones.mobile.href} className="block text-lg font-bold text-brand hover:underline">
                  {site.phones.mobile.label}
                </a>
                <a href={site.phones.landline.href} className="block text-lg font-bold text-brand hover:underline">
                  {site.phones.landline.label}
                </a>
              </p>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6">
              <IconBadge>
                <MapPin className="size-6" />
              </IconBadge>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">Osobiście</h3>
              <p className="mt-2 text-muted">
                W rejestracji – {site.address.street} w Radomiu, {site.hours.short}.
              </p>
              <Link href="/kontakt/" className="mt-4 inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                Dojazd i mapa <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* NFZ, LUX MED i prywatnie */}
        <section aria-labelledby="nfz-tytul">
          <SectionHeading id="nfz-tytul" eyebrow="Formy wizyt" title={"Wizyta w ramach NFZ, LUX MED czy prywatnie?"} />
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <IconBadge>
                  <ShieldCheck className="size-6" />
                </IconBadge>
                <h3 className="font-display text-xl font-bold text-navy">W ramach umowy z NFZ</h3>
              </div>
              <ul className="mt-5 space-y-3 text-ink">
                <li>Współpracujemy z Narodowym Funduszem Zdrowia – świadczenia w ramach umowy są dla pacjentów bezpłatne.</li>
                <li>Potrzebne jest skierowanie od lekarza. Dostępne terminy przekaże rejestracja.</li>
                <li>
                  W poradni rehabilitacji NFZ przyjmują:{" "}
                  {physicians.map((p, i) => (
                    <span key={p.name}>
                      <strong className="text-navy">{p.name}</strong> ({p.role}){i < physicians.length - 1 ? " oraz " : "."}
                    </span>
                  ))}
                </li>
              </ul>
            </div>
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <IconBadge>
                  <Wallet className="size-6" />
                </IconBadge>
                <h3 className="font-display text-xl font-bold text-navy">Prywatnie (odpłatnie)</h3>
              </div>
              <ul className="mt-5 space-y-3 text-ink">
                <li>Skierowanie nie jest potrzebne – wystarczy umówić termin.</li>
                <li>
                  <strong className="text-navy">Konsultacja fizjoterapeutyczna osób dorosłych jest bezpłatna</strong> – obejmuje badanie i dobór zabiegów.
                </li>
                <li>
                  Ceny zabiegów znajdziesz w{" "}
                  <Link href="/cennik/" className="font-semibold text-brand underline underline-offset-2">
                    cenniku
                  </Link>
                  .
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-4 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <Image
              src="/assets/img/luxmed-logo.png"
              alt="Grupa LUX MED"
              width={640}
              height={213}
              sizes="160px"
              className="h-12 w-auto shrink-0 self-start sm:self-center"
            />
            <div>
              <h3 className="font-display text-xl font-bold text-navy">Pacjenci LUX MED</h3>
              <p className="mt-2 text-ink">
                Poza umową z NFZ mamy również umowę z Grupą LUX&nbsp;MED. O zasadach przyjęć i potrzebnych dokumentach poinformuje rejestracja.
              </p>
            </div>
          </div>
        </section>

        {/* Przygotowanie */}
        <section aria-labelledby="przygotowanie-tytul">
          <SectionHeading id="przygotowanie-tytul" eyebrow="Pierwsza wizyta" title="Jak przygotować się do wizyty?" lead="Zabierz ze sobą:" />
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {prepare.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-3xl bg-paper p-6">
                <IconBadge className="bg-white">
                  <Icon className="size-6" />
                </IconBadge>
                <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Udogodnienia i dokumentacja */}
        <section aria-label="Udogodnienia i dokumentacja medyczna" className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-navy">Udogodnienia w Centrum</h2>
            <ul className="mt-5 space-y-3">
              {amenities.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3 text-ink">
                  <Icon className="size-5 shrink-0 text-brand" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-navy">Dokumentacja medyczna</h2>
            <p className="mt-3 text-muted">O udostępnienie dokumentacji medycznej możesz poprosić w rejestracji. {documentationFees.title}:</p>
            <ul className="mt-4 space-y-2">
              {documentationFees.items.map((fee) => (
                <li key={fee} className="flex gap-3 text-ink">
                  <FileText className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                  {fee}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Prawa pacjenta */}
        <section aria-labelledby="prawa-tytul" className="flex flex-col gap-6 rounded-4xl bg-paper p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-5">
            <IconBadge className="hidden bg-white sm:grid">
              <Scale className="size-6" />
            </IconBadge>
            <div>
              <h2 id="prawa-tytul" className="font-display text-2xl font-extrabold text-navy">
                Prawa pacjenta
              </h2>
              <p className="mt-2 max-w-2xl text-muted">
                Każdemu pacjentowi przysługują prawa określone w ustawie o prawach pacjenta i Rzeczniku Praw Pacjenta. Skierowania, e-recepty i
                historię leczenia sprawdzisz w Internetowym Koncie Pacjenta.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2">
            <a
              href="https://www.gov.pl/web/rpp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
            >
              Rzecznik Praw Pacjenta <ExternalLink className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://pacjent.gov.pl"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-brand hover:underline"
            >
              Internetowe Konto Pacjenta <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>

        {/* FAQ */}
        <section id="pytania" aria-labelledby="faq-tytul" className="scroll-mt-28">
          <SectionHeading id="faq-tytul" eyebrow="FAQ" title="Najczęściej zadawane pytania" />
          <div className="mt-8 grid gap-3 lg:grid-cols-2 lg:items-start">
            {faq.map((item) => (
              <details key={item.question} className="group rounded-3xl border border-line bg-white transition-shadow open:shadow-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 sm:p-6">
                  <h3 className="font-display text-base font-bold text-navy sm:text-lg">{item.question}</h3>
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-tint text-brand">
                    <ChevronDown className="details-chevron size-5 transition-transform" aria-hidden="true" />
                  </span>
                </summary>
                <p className="border-t border-line px-5 pb-6 pt-4 leading-relaxed text-muted sm:px-6">{item.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-muted">
            <Clock className="size-4 text-brand" aria-hidden="true" />
            Nie ma tu odpowiedzi na Twoje pytanie? Zadzwoń:{" "}
            <a href={site.phones.mobile.href} className="font-semibold text-brand hover:underline">
              {site.phones.mobile.label}
            </a>
          </p>
        </section>

        <CtaBanner />
      </Container>

      <JsonLd data={faqJsonLd(faq)} />
    </>
  );
}
