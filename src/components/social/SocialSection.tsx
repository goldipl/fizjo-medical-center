import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Container, Eyebrow } from "../ui";
import { socials } from "./SocialLinks";

// Prosty pasek z linkami do profili spolecznosciowych Centrum.
export function SocialSection() {
  return (
    <section id="social-media" aria-labelledby="social-heading" className="scroll-mt-24 pb-20 sm:pb-24">
      <Container>
        <div className="flex flex-col gap-6 rounded-2xl border border-line bg-paper p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:px-10">
          <div>
            <Eyebrow>Social media</Eyebrow>
            <h2 id="social-heading" className="mt-2 text-2xl font-extrabold text-navy sm:text-3xl">
              Bądź z nami na bieżąco
            </h2>
            <p className="mt-2 max-w-xl text-muted">Aktualności z życia Centrum i informacje o ofercie publikujemy na Facebooku i Instagramie.</p>
          </div>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:shrink-0">
            {socials.map(({ key, label, handle, url, Icon, brandBg }) => (
              <li key={key}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-xl border border-line bg-white p-3 pr-4 transition hover:border-brand/30 hover:shadow-soft"
                >
                  <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl text-white transition group-hover:brightness-110", brandBg)}>
                    <Icon className="size-5" />
                  </span>
                  <span className="min-w-0 leading-tight">
                    <span className="block font-bold text-navy">{label}</span>
                    <span className="block truncate text-sm text-muted">{handle}</span>
                  </span>
                  <ArrowUpRight className="ml-auto size-4 shrink-0 text-muted transition-colors group-hover:text-brand" aria-hidden="true" />
                  <span className="sr-only"> (otwiera się w nowej karcie)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
