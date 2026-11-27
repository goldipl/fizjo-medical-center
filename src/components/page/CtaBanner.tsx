import { BadgeCheck, Phone } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink, Rings } from "../ui";

export function CtaBanner({
  badge = "Dla pacjentów dorosłych",
  title = "Bezpłatna konsultacja z fizjoterapeutą",
  text = "Zbadamy, zdiagnozujemy i dobierzemy odpowiednie leczenie fizjoterapeutyczne.",
  className,
}: {
  badge?: ReactNode;
  title?: ReactNode;
  text?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "on-dark relative isolate overflow-hidden rounded-4xl bg-linear-to-br from-brand via-navy-2 to-navy p-7 text-white sm:p-10 lg:p-12",
        className,
      )}
    >
      <Rings className="-right-36 -top-44 -z-10 size-120 text-white/35" />
      <Image
        src="/brand/fizjomedica-figures.svg"
        alt=""
        width={260}
        height={260}
        unoptimized
        className="pointer-events-none absolute -bottom-12 right-1/3 -z-10 hidden w-64 opacity-7 lg:block"
      />
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          {badge && (
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold text-mist">
              <BadgeCheck className="size-4" aria-hidden="true" />
              {badge}
            </p>
          )}
          <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-3 max-w-2xl text-lg text-white/80">{text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <ButtonLink href={site.phones.mobile.href} variant="primary" size="lg">
            <Phone className="size-5" aria-hidden="true" />
            Zadzwoń: {site.phones.mobile.label}
          </ButtonLink>
          <ButtonLink href="/kontakt/" variant="ghost" size="lg">
            Kontakt i dojazd
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
