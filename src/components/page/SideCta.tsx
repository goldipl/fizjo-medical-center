import { Clock, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SocialIconLinks } from "../social/SocialLinks";
import { ButtonLink } from "../ui";

// Karta "Umow wizyte" do bocznych kolumn podstron.
export function SideCta({ title = "Umów wizytę", children, className }: { title?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("on-dark relative overflow-hidden rounded-3xl bg-navy p-6 text-white", className)}>
      <div className="absolute -right-16 -top-16 size-48 rounded-full bg-brand/60 blur-2xl" aria-hidden="true" />
      <div className="relative">
        <p className="font-display text-xl font-bold">{title}</p>
        {children && <div className="mt-2 text-sm leading-relaxed text-white/75">{children}</div>}
        <div className="mt-5 grid gap-2.5">
          <ButtonLink href={site.phones.mobile.href} variant="primary" className="w-full">
            <Phone className="size-4" aria-hidden="true" /> {site.phones.mobile.label}
          </ButtonLink>
          <ButtonLink href={site.phones.landline.href} variant="ghost" className="w-full">
            <Phone className="size-4" aria-hidden="true" /> {site.phones.landline.label}
          </ButtonLink>
        </div>
        <p className="mt-4 flex items-center gap-2 text-sm text-white/75">
          <Clock className="size-4 text-sky" aria-hidden="true" /> {site.hours.short}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-sm text-white/75">
          Obserwuj nas
          <SocialIconLinks variant="dark" />
        </div>
      </div>
    </div>
  );
}
