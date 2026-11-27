import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { SocialIconLinks } from "../social/SocialLinks";
import { Container } from "../ui";

export function TopBar() {
  return (
    <div className="on-dark hidden bg-navy text-[0.84rem] text-white/80 xl:block">
      <Container className="flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <a href={site.maps.place} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition hover:text-white">
            <MapPin className="size-4 text-sky" aria-hidden="true" />
            {site.address.street}, {site.address.postalCode} {site.address.city}
          </a>
          <span className="flex items-center gap-2">
            <Clock className="size-4 text-sky" aria-hidden="true" />
            Otwarte {site.hours.short}
          </span>
        </div>
        <div className="flex items-center gap-6">
          <a href={site.phones.landline.href} className="flex items-center gap-2 transition hover:text-white">
            <Phone className="size-4 text-sky" aria-hidden="true" />
            {site.phones.landline.label}
          </a>
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition hover:text-white">
            <Mail className="size-4 text-sky" aria-hidden="true" />
            {site.email}
          </a>
          <div className="flex items-center gap-2.5 border-l border-white/15 pl-6">
            <span className="text-white/60">Obserwuj nas</span>
            <SocialIconLinks variant="topbar" />
          </div>
        </div>
      </Container>
    </div>
  );
}
