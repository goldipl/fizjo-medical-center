import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks } from "@/components/content/Blocks";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/page/PageHero";
import { SideCta } from "@/components/page/SideCta";
import { TeamCard } from "@/components/team/TeamCards";
import { Container, SectionHeading } from "@/components/ui";
import { findMember, pageMetadata, physiotherapists, team, type TeamMember } from "@/lib/content";
import { personJsonLd } from "@/lib/seo";

// Profile zespolu pod dotychczasowymi adresami (np. /marcin-drewin/).
export const dynamicParams = false;

export function generateStaticParams() {
  return team.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(slug, `/${slug}/`);
}

const ctaText = "Zadzwoń do rejestracji, aby umówić wizytę lub zapytać o wolne terminy.";

// Najpierw osoby o podobnych specjalizacjach, potem pozostale.
function related(person: TeamMember) {
  return physiotherapists
    .filter((p) => p.slug !== person.slug)
    .map((p, index) => ({ p, index, score: p.tags.filter((t) => person.tags.includes(t)).length }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 4)
    .map(({ p }) => p);
}

export default async function TeamMemberPage({ params }: Props) {
  const { slug } = await params;
  const person = findMember(slug);
  if (!person) notFound();
  const path = `/${slug}/`;

  return (
    <>
      <PageHero
        eyebrow={person.role}
        title={person.name}
        crumbs={[
          { name: "Zespół", path: "/zespol/" },
          { name: person.name, path },
        ]}
      >
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Specjalizacje">
          {person.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/90">
              {tag}
            </li>
          ))}
        </ul>
      </PageHero>

      <Container className="grid gap-10 py-12 sm:py-16 md:grid-cols-[17rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-16">
        <aside className="space-y-6 md:sticky md:top-28 md:self-start">
          <div className="relative mx-auto aspect-4/5 max-w-80 overflow-hidden rounded-3xl bg-tint shadow-soft">
            <Image src={person.photo} alt={`${person.name} – ${person.role}`} fill loading="eager" fetchPriority="high" sizes="320px" className="object-cover object-top" />
          </div>
          {/* Na szerszych ekranach karta jest w kolumnie bocznej, na telefonie - pod biogramem */}
          <SideCta className="hidden md:block">{ctaText}</SideCta>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <Blocks blocks={person.blocks} />
          <SideCta className="mt-10 md:hidden">{ctaText}</SideCta>
          <Link href="/zespol/" className="mt-10 inline-flex items-center gap-2 font-semibold text-brand hover:underline hover:underline-offset-4">
            <ArrowLeft className="size-4" aria-hidden="true" /> Wróć do zespołu
          </Link>
        </article>
      </Container>

      <section aria-labelledby="inni-specjalisci" className="bg-paper py-16 sm:py-20">
        <Container>
          <SectionHeading id="inni-specjalisci" eyebrow="Zespół" title="Poznaj także" />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related(person).map((member) => (
              <li key={member.slug}>
                <TeamCard member={member} sizes="(min-width: 1024px) 300px, 50vw" />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <JsonLd data={personJsonLd(person, path)} />
    </>
  );
}
