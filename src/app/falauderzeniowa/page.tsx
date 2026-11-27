import content from "@content/falauderzeniowa.json";
import { TherapyLayout } from "@/components/page/TherapyLayout";
import { bodyShaping, findPrice, metaDescription, pageMetadata, treatmentPrice, type Block } from "@/lib/content";

export const metadata = pageMetadata("falauderzeniowa", "/falauderzeniowa/");

export default function ShockwavePage() {
  return (
    <TherapyLayout
      path="/falauderzeniowa/"
      crumb="Fala uderzeniowa"
      title="Fala uderzeniowa – nowoczesna metoda leczenia"
      lead="Fizykoterapia nie przyniosła rezultatu? Terapia falą uderzeniową działa przeciwbólowo, poprawia przepływ krwi w leczonym miejscu i stymuluje regenerację tkanek miękkich."
      therapy="Terapia falą uderzeniową"
      description={metaDescription("falauderzeniowa")}
      blocks={content.blocks as Block[]}
      prices={[
        { label: "Zabieg falą uderzeniową", price: findPrice("Fala uderzeniowa") },
        { label: "Fala uderzeniowa na cellulit", price: treatmentPrice(bodyShaping, "Fala uderzeniowa"), href: "/modelowanie-sylwetki/" },
      ]}
      related={[
        { label: "TR-Therapy", href: "/trtherapy/" },
        { label: "Terapia manualna", href: "/oferta/#terapia-manualna" },
        { label: "Fizykoterapia", href: "/oferta/#fizykoterapia" },
        { label: "Modelowanie sylwetki", href: "/modelowanie-sylwetki/" },
      ]}
    />
  );
}
