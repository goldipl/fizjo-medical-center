import { ClipboardCheck, PhoneCall, Stethoscope, Target } from "lucide-react";
import { CtaBanner } from "../page/CtaBanner";
import { Container, SectionHeading } from "../ui";

const steps = [
  {
    icon: PhoneCall,
    title: "Umów wizytę",
    text: "Zadzwoń do rejestracji – pomożemy dobrać specjalistę i dogodny termin.",
  },
  {
    icon: Stethoscope,
    title: "Konsultacja i badanie",
    text: "Fizjoterapeuta przeprowadzi badanie, zdiagnozuje problem i dobierze odpowiednie leczenie.",
  },
  {
    icon: ClipboardCheck,
    title: "Plan terapii",
    text: "Najważniejszy jest cel, który chcesz osiągnąć. Wyznaczamy kolejne etapy leczenia.",
  },
  {
    icon: Target,
    title: "Powrót do sprawności",
    text: "Krok po kroku, z pomocą zespołu i nowoczesnych metod, zmierzamy do zamierzonego celu.",
  },
];

export function Process() {
  return (
    <section aria-labelledby="proces-heading" className="py-20 sm:py-24">
      <Container>
        <SectionHeading
          id="proces-heading"
          align="center"
          eyebrow="Jak pracujemy"
          title="Jak wygląda leczenie w FizjoMedica?"
          lead="Terapia zaczyna się od rozmowy i badania – potem wspólnie ustalamy cel i plan działania."
        />
        <ol className="relative mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-linear-to-r from-sky via-leaf to-sun lg:block" aria-hidden="true" />
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-full border-4 border-white bg-tint text-brand shadow-soft">
                <Icon className="size-7" aria-hidden="true" />
                <span className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-accent text-xs font-bold text-white">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ol>
        <CtaBanner className="mt-16" />
      </Container>
    </section>
  );
}
