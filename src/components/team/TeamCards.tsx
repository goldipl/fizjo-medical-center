import { ArrowRight, Stethoscope } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ElementType } from "react";
import type { Physician, TeamMember } from "@/lib/content";
import { cn } from "@/lib/utils";

export function TeamCard({
  member,
  as: Heading = "h3",
  sizes = "(min-width: 1280px) 280px, (min-width: 768px) 33vw, 70vw",
  className,
}: {
  member: TeamMember;
  as?: ElementType;
  sizes?: string;
  className?: string;
}) {
  return (
    <Link
      href={`/${member.slug}/`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-lift",
        className,
      )}
    >
      <span className="relative block aspect-4/5 overflow-hidden bg-tint">
        <Image
          src={member.photo}
          alt={`${member.name} – ${member.role}`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </span>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="font-display text-lg font-bold leading-snug text-navy">{member.name}</Heading>
        <p className="mt-0.5 text-sm text-muted">{member.role}</p>
        <p className="mt-3 flex flex-wrap gap-1.5">
          {member.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="rounded-full bg-tint px-2.5 py-1 text-xs font-medium text-brand">
              {tag}
            </span>
          ))}
        </p>
        <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
          Poznaj specjalistę
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function PhysicianCard({ physician, as: Heading = "h3" }: { physician: Physician; as?: ElementType }) {
  return (
    <div className="flex items-center gap-4 rounded-3xl border border-line bg-white p-5">
      <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-brand to-sky text-white" aria-hidden="true">
        <Stethoscope className="size-7" />
      </span>
      <div className="min-w-0">
        <Heading className="font-display text-lg font-bold text-navy">{physician.name}</Heading>
        <p className="text-muted">{physician.role}</p>
        <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-leaf-dark">Poradnia rehabilitacji NFZ</p>
      </div>
    </div>
  );
}
