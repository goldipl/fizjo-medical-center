import type { ReactNode } from "react";
import { PageHero } from "@/components/page/PageHero";
import { Container } from "@/components/ui";
import { pageMetadata } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = pageMetadata("polityka-prywatnosci", "/polityka-prywatnosci/");

// UWAGA: tresc wzorcowa - przed publikacja nalezy ja zweryfikowac z administratorem danych
// (np. dane Inspektora Ochrony Danych, jesli zostal wyznaczony, oraz dostawcow uslug).
const UPDATED = "20 listopada 2026 r.";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-8 first:border-0 first:pt-0">
      <h2 className="font-display text-xl font-extrabold text-navy sm:text-2xl">{title}</h2>
      <div className="rich mt-4 text-ink">{children}</div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Informacje prawne"
        title="Polityka prywatności"
        lead={`Zasady przetwarzania danych osobowych i korzystania z plików cookies na stronie ${site.domainLabel}. Ostatnia aktualizacja: ${UPDATED}`}
        crumbs={[{ name: "Polityka prywatności", path: "/polityka-prywatnosci/" }]}
      />
      <Container className="max-w-4xl space-y-8 py-12 sm:py-16">
        <Section title="1. Administrator danych">
          <p>
            Administratorem danych osobowych jest {site.legalName}, {site.address.street}, {site.address.postalCode} {site.address.city}{" "}
            (dalej: „Centrum”). W sprawach dotyczących danych osobowych można kontaktować się pod adresem e-mail{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a> lub telefonicznie: {site.phones.landline.label}.
          </p>
        </Section>

        <Section title="2. Cele i podstawy przetwarzania">
          <p>
            Strona ma charakter informacyjny – nie zawiera formularzy, kont użytkowników ani systemu rezerwacji online. Dane osobowe
            przetwarzamy, gdy kontaktujesz się z nami telefonicznie lub e-mailowo:
          </p>
          <ul>
            <li>w celu udzielenia odpowiedzi i umówienia wizyty – art. 6 ust. 1 lit. b i f RODO,</li>
            <li>
              w celu udzielania świadczeń zdrowotnych i prowadzenia dokumentacji medycznej – art. 9 ust. 2 lit. h RODO w związku z przepisami
              ustawy o prawach pacjenta i Rzeczniku Praw Pacjenta,
            </li>
            <li>w celu ustalenia, dochodzenia lub obrony roszczeń – art. 6 ust. 1 lit. f RODO.</li>
          </ul>
          <p>Szczegółowe informacje o przetwarzaniu danych pacjentów można uzyskać w rejestracji Centrum.</p>
        </Section>

        <Section title="3. Pliki cookies i logi serwera">
          <p>
            Strona nie korzysta z plików cookies analitycznych ani marketingowych i nie śledzi odwiedzających. Serwer hostingowy może zapisywać
            standardowe logi (m.in. adres IP, datę i godzinę odwiedzin, rodzaj przeglądarki) w celu zapewnienia bezpieczeństwa i prawidłowego
            działania strony.
          </p>
        </Section>

        <Section title="4. Treści z serwisów zewnętrznych">
          <p>
            Na stronie można wyświetlić mapę Google Maps oraz filmy z serwisu YouTube (Google). Treści te ładują się dopiero po kliknięciu
            odpowiedniego przycisku. Od tego momentu Google może przetwarzać Twoje dane (np. adres IP) i zapisywać pliki cookies zgodnie z
            własną polityką prywatności:{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
              policies.google.com/privacy
            </a>
            .
          </p>
        </Section>

        <Section title="5. Media społecznościowe">
          <p>
            Prowadzimy profile w serwisach{" "}
            <a href={site.social.facebook.url} target="_blank" rel="noopener noreferrer">
              Facebook
            </a>{" "}
            i{" "}
            <a href={site.social.instagram.url} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            . Kliknięcie odnośnika przenosi do serwisu Meta Platforms, w którym obowiązują jego zasady. Dane osób obserwujących nasze profile
            lub komentujących posty przetwarzamy w celu prowadzenia profili i komunikacji z użytkownikami (art. 6 ust. 1 lit. f RODO).
          </p>
        </Section>

        <Section title="6. Odbiorcy danych">
          <p>
            Dane mogą być powierzane podmiotom, które wspierają nas technicznie (np. dostawcy hostingu i poczty elektronicznej), wyłącznie w
            zakresie niezbędnym do świadczenia tych usług, oraz udostępniane podmiotom uprawnionym na podstawie przepisów prawa.
          </p>
        </Section>

        <Section title="7. Okres przechowywania">
          <p>
            Korespondencję przechowujemy przez czas potrzebny do jej obsługi, a następnie do upływu terminu przedawnienia ewentualnych roszczeń.
            Dokumentację medyczną przechowujemy przez okresy określone w przepisach prawa.
          </p>
        </Section>

        <Section title="8. Twoje prawa">
          <p>
            W zakresie przewidzianym przez RODO przysługuje Ci prawo dostępu do danych, ich sprostowania, usunięcia lub ograniczenia
            przetwarzania, prawo do przenoszenia danych oraz prawo wniesienia sprzeciwu. Masz także prawo wnieść skargę do Prezesa Urzędu
            Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa,{" "}
            <a href="https://uodo.gov.pl" target="_blank" rel="noopener noreferrer">
              uodo.gov.pl
            </a>
            ).
          </p>
        </Section>

        <Section title="9. Zmiany polityki prywatności">
          <p>
            Polityka prywatności może być aktualizowana, np. w związku ze zmianą przepisów lub funkcji strony. Aktualna wersja jest zawsze
            dostępna na tej stronie.
          </p>
        </Section>
      </Container>
    </>
  );
}
