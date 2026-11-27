import { ArrowRight } from "lucide-react";
import { physicians, physiotherapists, reception } from "@/lib/content";
import { Carousel } from "../Carousel";
import { PhysicianCard, TeamCard } from "../team/TeamCards";
import { ButtonLink, Container, SectionHeading } from "../ui";

export function TeamPreview() {
  const members = [...physiotherapists, ...reception];
  return (
    <section id="zespol" aria-labelledby="zespol-heading" className="scroll-mt-24 py-20 sm:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHeading
            id="zespol-heading"
            eyebrow="Nasz zespół"
            title="Specjaliści, którzy stale się rozwijają"
            lead="Magistrowie fizjoterapii po uniwersytetach medycznych i lekarze specjaliści poradni rehabilitacji NFZ. Kliknij, aby poznać kwalifikacje i ukończone kursy."
            className="max-w-3xl"
          />
          <ButtonLink href="/zespol/" variant="outline">
            Cały zespół <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {physicians.map((p) => (
            <PhysicianCard key={p.name} physician={p} />
          ))}
        </div>

        <div className="mt-8">
          <Carousel label="Fizjoterapeuci i rejestracja">
            {members.map((member) => (
              <li key={member.slug} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] xl:w-[calc((100%-3rem)/4)]">
                <TeamCard member={member} />
              </li>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
