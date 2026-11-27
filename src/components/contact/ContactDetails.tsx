import { Clock, Mail, MapPin, Phone, Smartphone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function ContactCard({ href, icon, label, children, external }: { href: string; icon: ReactNode; label: string; children: ReactNode; external?: boolean }) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-brand transition-colors group-hover:bg-brand group-hover:text-white">
        {icon}
      </span>
      <span className="min-w-0 leading-snug">
        <span className="block text-xs font-bold uppercase tracking-[0.08em] text-muted">{label}</span>
        <span className="block wrap-break-word font-semibold text-navy">{children}</span>
      </span>
    </a>
  );
}

export function ContactCards({ className }: { className?: string }) {
  return (
    <div className={cn("grid gap-3 sm:grid-cols-2", className)}>
      <ContactCard href={site.phones.mobile.href} icon={<Smartphone className="size-5" aria-hidden="true" />} label="Tel. komórkowy">
        {site.phones.mobile.label}
      </ContactCard>
      <ContactCard href={site.phones.landline.href} icon={<Phone className="size-5" aria-hidden="true" />} label="Tel. stacjonarny">
        {site.phones.landline.label}
      </ContactCard>
      <ContactCard href={`mailto:${site.email}`} icon={<Mail className="size-5" aria-hidden="true" />} label="E-mail">
        {site.email}
      </ContactCard>
      <ContactCard href={site.maps.place} external icon={<MapPin className="size-5" aria-hidden="true" />} label="Adres">
        {site.address.street}, {site.address.city}
      </ContactCard>
    </div>
  );
}

export function OpeningHours({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-line bg-white p-5", className)}>
      <h3 className="flex items-center gap-2 font-display text-lg font-bold text-navy">
        <Clock className="size-5 text-brand" aria-hidden="true" /> Godziny otwarcia
      </h3>
      <dl className="mt-3 divide-y divide-line">
        {site.hours.rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-2.5">
            <dt className="text-muted">{row.label}</dt>
            <dd className={cn("font-semibold", row.open ? "text-navy" : "text-muted")}>{row.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-sm text-muted">Rehabilitację z dojazdem do domu pacjenta umawiamy indywidualnie.</p>
    </div>
  );
}
