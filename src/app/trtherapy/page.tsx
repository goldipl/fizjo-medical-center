import content from "@content/trtherapy.json";
import { TherapyLayout } from "@/components/page/TherapyLayout";
import { bodyShaping, findPrice, metaDescription, pageMetadata, treatmentPrice, type Block } from "@/lib/content";

export const metadata = pageMetadata("trtherapy", "/trtherapy/");

export default function TrTherapyPage() {
  return (
    <TherapyLayout
      path="/trtherapy/"
      crumb="TR-Therapy"
      title="TR-Therapy – terapia radiofalowa ukierunkowana"
      lead="BTL-6000 TR-Therapy przenosi fale o częstotliwości radiowej przez tkanki, tworząc ich selektywne przegrzanie. Efekt: ulga w bólu, rozluźnienie mięśni, mniejszy obrzęk i szybsza regeneracja tkanek."
      therapy="Terapia radiofalowa ukierunkowana TR-Therapy"
      description={metaDescription("trtherapy")}
      blocks={content.blocks as Block[]}
      prices={[
        { label: "Tecar TR-Therapy", price: findPrice("Tecar Tr-Therapy") },
        { label: "TR-Therapy Beauty – wysmuklenie sylwetki", price: treatmentPrice(bodyShaping, "Tr-Therapy Beauty"), href: "/modelowanie-sylwetki/" },
      ]}
      related={[
        { label: "Fala uderzeniowa", href: "/falauderzeniowa/" },
        { label: "Termolifting TR-Beauty", href: "/twarz/" },
        { label: "Fizykoterapia", href: "/oferta/#fizykoterapia" },
        { label: "Masaż leczniczy", href: "/oferta/#masaz-leczniczy" },
      ]}
    />
  );
}
