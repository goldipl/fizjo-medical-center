"use client";

import { ArrowLeft, ArrowRight, Clock, Pause, Phone, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { ButtonLink, Container } from "../ui";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  /** Koncowka tytulu wyrozniona kolorem, np. "w Radomiu". */
  accent?: string;
  text: string;
  cta: { label: string; href: string };
  /** position = CSS object-position, gdy trzeba przesunac kadr. */
  image: { src: string; alt: string; position?: string };
};

// Czas wyswietlania jednego slajdu (ms).
const DURATION = 7000;

// Ustawienie systemowe "ogranicz ruch" - wtedy slider nie przewija sie sam.
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange: () => void) => {
  const mq = window.matchMedia(MOTION_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useReducedMotion = () =>
  useSyncExternalStore(subscribeMotion, () => window.matchMedia(MOTION_QUERY).matches, () => false);

const controlClass =
  "grid size-10 cursor-pointer place-items-center rounded-full border border-white/20 text-white transition hover:border-white hover:bg-white hover:text-navy";

export function HeroSlider({ slides }: { slides: HeroSlide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = useReducedMotion();
  const touchX = useRef<number | null>(null);

  const count = slides.length;
  const go = (i: number) => setIndex((i + count) % count);
  // autoplay = slider sam sie przewija; running = w tej chwili nie jest wstrzymany najechaniem/fokusem.
  const autoplay = count > 1 && !paused && !reducedMotion;
  const running = autoplay && !hovered && !focused;

  // Tekst slajdu wjezdza od dolu, kolejne elementy z opoznieniem; przy wyjsciu szybko znika.
  const reveal = (active: boolean, step: number): { className: string; style: CSSProperties } => ({
    className: cn(
      "transition-[opacity,translate] ease-out",
      active ? "translate-y-0 opacity-100 duration-700" : "translate-y-5 opacity-0 duration-300",
    ),
    style: { transitionDelay: active ? `${200 + step * 110}ms` : "0ms" },
  });

  return (
    <section
      aria-roledescription="karuzela"
      aria-label="Centrum Medyczne FizjoMedica – najważniejsze usługi"
      className="on-dark relative isolate overflow-hidden bg-navy text-white lg:flex lg:min-h-[calc((100svh-5rem)*0.6)] lg:items-center xl:min-h-[calc((100svh-7.5rem)*0.6)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Zdjecia: na telefonie pasek u gory, od lg prawa polowa sekcji. */}
      <div className="relative h-60 overflow-hidden sm:h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
        {slides.map((slide, i) => (
          <Image
            key={slide.image.src}
            src={slide.image.src}
            alt={i === index ? slide.image.alt : ""}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            loading={i === 0 ? "eager" : "lazy"}
            fetchPriority={i === 0 ? "high" : "auto"}
            className={cn("object-cover saturate-[.85]", i === index ? "scale-100 opacity-100" : "scale-110 opacity-0")}
            // Tailwind v4 skaluje wlasciwoscia `scale`, wiec to ja animujemy (powolny "Ken Burns").
            style={{ objectPosition: slide.image.position, transition: "opacity 1.2s ease, scale 8s ease-out" }}
          />
        ))}
        {/* Przejscie zdjecia w granatowy panel z tekstem. */}
        <div
          className="absolute inset-0 bg-linear-to-t from-navy via-navy/10 to-transparent lg:bg-linear-to-r lg:via-navy/25 lg:via-20% lg:to-55%"
          aria-hidden="true"
        />
        {/* Prawa krawedz karty = prawa krawedz kontenera (max-w-7xl, padding 2rem od lg).
            Od lg zdjecie zajmuje polowe sekcji, wiec 100% - 38rem = (szerokosc sekcji - 80rem) / 2 + 2rem.
            Od lg karta stoi wyzej (bottom-20), bo na dol hero nachodzi karta atutow (Highlights, -mt-14). */}
        <p className="absolute bottom-4 right-4 flex items-center gap-3 rounded-xl border border-white/15 bg-navy/60 py-2.5 pl-3 pr-4 backdrop-blur-md sm:bottom-6 sm:right-6 lg:bottom-20 lg:right-[max(2rem,calc(100%_-_38rem))]">
          <Clock className="size-5 text-white/80" aria-hidden="true" />
          <span className="leading-tight">
            <span className="block text-xs text-white/65">Zapraszamy</span>
            <span className="block font-semibold text-white">{site.hours.short}</span>
          </span>
        </p>
      </div>

      <Container className="relative">
        {/* Dolny odstep zostawia miejsce na karte atutow (Highlights), ktora nachodzi na hero.
            Od lg wieksze odstepy pionowe - hero na desktopie ok. 20% wyzsze niz sama tresc. */}
        <div className="pb-16 pt-9 sm:pb-20 sm:pt-12 lg:w-1/2 lg:pb-38 lg:pr-10 lg:pt-25">
          {/* Wszystkie slajdy w jednej komorce siatki - wysokosc = najwyzszy slajd, nic nie skacze. */}
          <div className="grid" aria-live={running ? "off" : "polite"}>
            {slides.map((slide, i) => {
              const active = i === index;
              const Heading = i === 0 ? "h1" : "h2";
              const eyebrow = reveal(active, 0);
              const title = reveal(active, 1);
              const text = reveal(active, 2);
              const actions = reveal(active, 3);
              return (
                <div
                  key={slide.title}
                  role="group"
                  aria-roledescription="slajd"
                  aria-label={`${i + 1} z ${count}`}
                  aria-hidden={!active}
                  inert={!active}
                  className={cn("[grid-area:1/1]", !active && "pointer-events-none")}
                >
                  <p className={cn(eyebrow.className, "text-[0.8rem] font-bold uppercase tracking-[0.16em] text-sky")} style={eyebrow.style}>
                    {slide.eyebrow}
                  </p>
                  <Heading
                    // Rozmiary dobrane tak, by tytuly miescily sie w 2 liniach w polowie ekranu.
                    className={cn(
                      title.className,
                      "mt-4 text-[2.3rem] font-extrabold leading-[1.06] text-white sm:text-5xl lg:text-[2.25rem] xl:text-[2.85rem]",
                    )}
                    style={title.style}
                  >
                    {slide.title}
                    {slide.accent && (
                      <>
                        {" "}
                        <span className="text-sky">{slide.accent}</span>
                      </>
                    )}
                  </Heading>
                  <p className={cn(text.className, "mt-5 max-w-xl text-lg leading-relaxed text-white/75")} style={text.style}>
                    {slide.text}
                  </p>
                  <div className={cn(actions.className, "mt-8 flex flex-wrap gap-3")} style={actions.style}>
                    <ButtonLink href={site.phones.mobile.href} size="lg">
                      <Phone className="size-5" aria-hidden="true" />
                      {/* Na lg (wąska kolumna) bez numeru - jest w naglowku - zeby przyciski zmiescily sie w rzedzie */}
                      Umów wizytę<span className="lg:hidden xl:inline">{site.phones.mobile.label}</span>
                    </ButtonLink>
                    <ButtonLink href={slide.cta.href} variant="ghost" size="lg">
                      {slide.cta.label} <ArrowRight className="size-5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </div>
              );
            })}
          </div>

          {count > 1 && (
            <div className="mt-10 flex items-center gap-4 sm:gap-6">
              <p className="shrink-0 font-display text-sm font-semibold tabular-nums text-white/55">
                <span className="text-white">{String(index + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
              </p>
              <div className="flex flex-1 items-center gap-2 sm:max-w-60">
                {slides.map((slide, i) => (
                  <button
                    key={slide.title}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Slajd ${i + 1}: ${slide.eyebrow}`}
                    aria-current={i === index ? "true" : undefined}
                    className="group flex-1 cursor-pointer py-3"
                  >
                    <span className="block h-0.5 overflow-hidden rounded-full bg-white/20 transition-colors group-hover:bg-white/40">
                      {i === index && (
                        // Pasek postepu; po jego zakonczeniu przechodzimy do nastepnego slajdu.
                        <span
                          key={index}
                          className="block h-full origin-left bg-white"
                          style={
                            autoplay
                              ? { animation: `hero-progress ${DURATION}ms linear forwards`, animationPlayState: running ? "running" : "paused" }
                              : undefined
                          }
                          onAnimationEnd={() => go(index + 1)}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
              <div className="ml-auto flex shrink-0 gap-2">
                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setPaused(!paused)}
                    aria-label={paused ? "Wznów automatyczne przewijanie" : "Zatrzymaj automatyczne przewijanie"}
                    className={controlClass}
                  >
                    {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
                  </button>
                )}
                <button type="button" onClick={() => go(index - 1)} aria-label="Poprzedni slajd" className={controlClass}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </button>
                <button type="button" onClick={() => go(index + 1)} aria-label="Następny slajd" className={controlClass}>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
