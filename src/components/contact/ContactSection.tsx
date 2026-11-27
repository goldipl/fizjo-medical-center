import { SocialButtons } from "../social/SocialLinks";
import { Container, SectionHeading } from "../ui";
import { ContactCards, OpeningHours } from "./ContactDetails";
import { MapEmbed } from "./MapEmbed";

export function ContactSection({ id = "kontakt" }: { id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24 bg-paper py-20 sm:py-24">
      <Container>
        <SectionHeading
          id={`${id}-heading`}
          eyebrow="Kontakt"
          title="Umów wizytę w FizjoMedica"
          lead="Wizyty umawiamy telefonicznie – zadzwoń, a pomożemy dobrać termin i specjalistę. Rejestracja czynna od poniedziałku do piątku w godzinach 7:00–18:00."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <ContactCards />
            <OpeningHours />
            <div className="rounded-2xl border border-line bg-white p-5">
              <h3 className="font-display text-lg font-bold text-navy">Jesteśmy w social mediach</h3>
              <SocialButtons className="mt-3" />
            </div>
          </div>
          <MapEmbed className="min-h-96 lg:min-h-full" />
        </div>
      </Container>
    </section>
  );
}
