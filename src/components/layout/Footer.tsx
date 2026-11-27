import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { footerNav } from "@/lib/navigation";
import { site } from "@/lib/site";
import { Logo } from "../Logo";
import { SocialButtons } from "../social/SocialLinks";
import { Container, Rings } from "../ui";

export function Footer() {
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-navy text-white/75">
      <Rings className="-right-56 -top-64 -z-10 size-160 text-sky/40" />

      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.9fr_1.2fr] lg:gap-10 lg:py-20">
        <div>
          <Link href="/" aria-label={`${site.name} – strona główna`} className="inline-block">
            <Logo variant="inverse" className="h-14 w-auto" />
          </Link>
          <p className="mt-6 max-w-sm leading-relaxed">
            Centrum fizjoterapii i rehabilitacji w Radomiu. Od {site.foundingYear} roku pomagamy pacjentom wracać do sprawności – w ramach
            umów z NFZ i LUX&nbsp;MED oraz prywatnie.
          </p>
          <p className="mt-8 text-sm font-bold uppercase tracking-[0.14em] text-white">Obserwuj nas</p>
          <SocialButtons tone="dark" className="mt-3 max-w-xs" />
        </div>

        {footerNav.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <p className="font-display text-lg font-bold text-white">{column.title}</p>
            <ul className="mt-5 space-y-3">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition hover:text-white hover:underline hover:underline-offset-4">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <p className="font-display text-lg font-bold text-white">Kontakt</p>
          <address className="mt-5 space-y-3.5 not-italic">
            <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition hover:text-white">
              <MapPin className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
              <span>
                {site.legalName}
                <br />
                {site.address.street}, {site.address.postalCode} {site.address.city}
              </span>
            </a>
            <a href={site.phones.mobile.href} className="flex gap-3 transition hover:text-white">
              <Phone className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
              <span>
                {site.phones.mobile.label}
                <span className="text-white/45"> · </span>
                {site.phones.landline.label}
              </span>
            </a>
            <a href={`mailto:${site.email}`} className="flex gap-3 transition hover:text-white">
              <Mail className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
              {site.email}
            </a>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-5 shrink-0 text-sky" aria-hidden="true" />
              <span>
                {site.hours.rows[0].label}: {site.hours.rows[0].value}
              </span>
            </p>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm text-white/60 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName} · Wszelkie prawa zastrzeżone – zakaz kopiowania, cytowania lub przetwarzania w
            jakiejkolwiek formie bez naszej zgody.
          </p>
          <p className="shrink-0">
            Projekt i realizacja:{" "}
            <a href={site.author.url} target="_blank" rel="noopener noreferrer" className="font-medium text-white/80 underline-offset-4 hover:underline">
              {site.author.name}
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
