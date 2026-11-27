import type { Metadata } from "next";
import { ButtonLink, Container, Rings } from "@/components/ui";

export const metadata: Metadata = {
  title: "Nie znaleziono strony",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-tint to-white py-24 sm:py-32">
      <Rings className="left-1/2 top-1/2 -z-10 size-168 -translate-x-1/2 -translate-y-1/2 text-halo" />
      <Container className="text-center">
        <p className="text-gradient-brand font-display text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold text-navy sm:text-4xl">Nie znaleziono strony</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-muted">
          Strona mogła zostać przeniesiona lub usunięta. Sprawdź adres albo przejdź do jednej z poniższych stron.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="brand">
            Strona główna
          </ButtonLink>
          <ButtonLink href="/oferta/" variant="outline">
            Oferta
          </ButtonLink>
          <ButtonLink href="/cennik/" variant="outline">
            Cennik
          </ButtonLink>
          <ButtonLink href="/kontakt/" variant="outline">
            Kontakt
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
