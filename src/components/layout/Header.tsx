"use client";

import { ArrowRight, ChevronDown, Clock, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, offerMenu } from "@/lib/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "../Logo";
import { SocialButtons } from "../social/SocialLinks";
import { Container } from "../ui";

const offerPaths = ["/oferta/", "/falauderzeniowa/", "/trtherapy/", "/zabiegi-upiekszajace/", "/twarz/", "/masaze-relaksacyjne/", "/modelowanie-sylwetki/"];

const navItemClass =
  "flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition-colors hover:bg-tint hover:text-brand";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Panel "Oferta" otwierany kliknieciem. Zapamietujemy sciezke, na ktorej go otwarto,
  // wiec po przejsciu na inna strone zamyka sie sam.
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const megaOpen = megaPath === pathname;
  const closeMega = () => setMegaPath(null);
  const megaRef = useRef<HTMLLIElement>(null);
  const megaButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!megaOpen) return;
    const isOutside = (target: EventTarget | null) => !megaRef.current?.contains(target as Node);
    const onPointerDown = (e: PointerEvent) => isOutside(e.target) && setMegaPath(null);
    const onFocusIn = (e: FocusEvent) => isOutside(e.target) && setMegaPath(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMegaPath(null);
      megaButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("keydown", onKey);
    };
  }, [megaOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    if (href === "/oferta/") return offerPaths.includes(pathname);
    return pathname === href;
  };
  const close = () => setOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-white/90 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "border-line shadow-[0_8px_30px_-18px_rgb(6_47_72/0.35)]" : "border-transparent",
      )}
    >
      <Container className="flex h-18 items-center justify-between gap-4 lg:h-20">
        <Link href="/" onClick={close} className="shrink-0" aria-label={`${site.name} – strona główna`}>
          <Logo className="h-11 w-auto sm:h-12 lg:h-[3.4rem]" />
        </Link>

        <nav aria-label="Główna nawigacja" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {mainNav.map((item) =>
              item.mega ? (
                <li key={item.href} ref={megaRef} className="relative">
                  <button
                    ref={megaButtonRef}
                    type="button"
                    onClick={() => setMegaPath(megaOpen ? null : pathname)}
                    aria-expanded={megaOpen}
                    aria-controls="offer-menu"
                    className={cn(navItemClass, megaOpen && "bg-tint", isActive(item.href) || megaOpen ? "text-brand" : "text-ink")}
                  >
                    {item.label}
                    <ChevronDown className={cn("size-4 transition-transform duration-200", megaOpen && "rotate-180")} aria-hidden="true" />
                  </button>
                  <div
                    id="offer-menu"
                    className={cn(
                      "absolute left-1/2 top-full z-50 w-200 -translate-x-1/2 pt-3 transition duration-200",
                      megaOpen ? "visible translate-y-0 opacity-100" : "invisible translate-y-1 opacity-0",
                    )}
                  >
                    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lift">
                      <div className="grid grid-cols-3 gap-6 p-6">
                        {offerMenu.map((column) => (
                          <div key={column.title}>
                            <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-muted">{column.title}</p>
                            <ul className="mt-3 space-y-0.5">
                              {column.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    onClick={closeMega}
                                    className="block rounded-xl px-3 py-2 font-medium text-ink transition-colors hover:bg-tint hover:text-brand"
                                  >
                                    {link.label}
                                    {link.description && <span className="mt-0.5 block text-xs font-normal text-muted">{link.description}</span>}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between gap-4 bg-tint px-9 py-4 text-sm">
                        <span className="font-medium text-navy">Konsultacja fizjoterapeutyczna dla dorosłych – bezpłatnie</span>
                        <div className="flex shrink-0 items-center gap-5">
                          <Link href="/oferta/" onClick={closeMega} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                            Wszystkie zabiegi <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                          <Link href="/cennik/" onClick={closeMega} className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
                            Zobacz cennik <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(navItemClass, isActive(item.href) ? "text-brand" : "text-ink")}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={site.phones.mobile.href}
            className="group hidden items-center gap-3 rounded-full bg-accent py-1.5 pl-1.5 pr-5 text-white shadow-[0_10px_24px_-10px_rgb(214_18_31/0.7)] transition hover:bg-accent-dark sm:inline-flex"
          >
            <span className="grid size-9 place-items-center rounded-full bg-white/15">
              <Phone className="size-4" aria-hidden="true" />
            </span>
            <span className="leading-tight">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-white/80">Umów wizytę</span>
              <span className="block font-bold">{site.phones.mobile.label}</span>
            </span>
          </a>
          <a
            href={site.phones.mobile.href}
            aria-label={`Zadzwoń: ${site.phones.mobile.label}`}
            className="grid size-11 place-items-center rounded-full bg-accent text-white sm:hidden"
          >
            <Phone className="size-5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
            className="grid size-11 cursor-pointer place-items-center rounded-full bg-tint text-navy transition hover:bg-mist xl:hidden"
          >
            {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Menu"
          className="h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-white lg:h-[calc(100dvh-5rem)] xl:hidden"
        >
          <Container className="grid gap-8 py-6 md:grid-cols-2">
            <ul className="divide-y divide-line">
              <li>
                <Link href="/" onClick={close} className="block py-3.5 text-lg font-semibold text-navy">
                  Strona główna
                </Link>
              </li>
              {mainNav.map((item) =>
                item.mega ? (
                  <li key={item.href}>
                    <details className="group">
                      <summary className="flex cursor-pointer items-center justify-between py-3.5 text-lg font-semibold text-navy">
                        {item.label}
                        <ChevronDown className="details-chevron size-5 text-brand transition-transform" aria-hidden="true" />
                      </summary>
                      <div className="space-y-5 pb-5 pl-1">
                        <Link href="/oferta/" onClick={close} className="inline-flex items-center gap-1.5 font-semibold text-brand">
                          Wszystkie zabiegi <ArrowRight className="size-4" aria-hidden="true" />
                        </Link>
                        {offerMenu.map((column) => (
                          <div key={column.title}>
                            <p className="text-xs font-bold uppercase tracking-[0.14em] text-muted">{column.title}</p>
                            <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                              {column.links.map((link) => (
                                <li key={link.href}>
                                  <Link href={link.href} onClick={close} className="block py-1.5 text-ink">
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn("block py-3.5 text-lg font-semibold", isActive(item.href) ? "text-brand" : "text-navy")}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>

            <div className="space-y-6">
              <div className="grid gap-3">
                <a href={site.phones.mobile.href} className="flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-semibold text-white">
                  <Phone className="size-5" aria-hidden="true" /> Zadzwoń: {site.phones.mobile.label}
                </a>
                <a
                  href={site.phones.landline.href}
                  className="flex items-center justify-center gap-2 rounded-full border border-brand/25 px-5 py-3.5 font-semibold text-brand"
                >
                  <Phone className="size-5" aria-hidden="true" /> {site.phones.landline.label}
                </a>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.14em] text-muted">Obserwuj nas</p>
                <SocialButtons className="mt-3" />
              </div>
              <div className="space-y-2 text-muted">
                <p className="flex items-center gap-2">
                  <MapPin className="size-4 text-brand" aria-hidden="true" /> {site.address.street}, {site.address.postalCode} {site.address.city}
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="size-4 text-brand" aria-hidden="true" /> {site.hours.short}
                </p>
              </div>
            </div>
          </Container>
        </nav>
      )}
    </header>
  );
}
