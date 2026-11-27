import content from "@content/masaze-relaksacyjne.json";
import { TreatmentPageView } from "@/components/content/TreatmentPageView";
import { pageMetadata, type TreatmentPage } from "@/lib/content";

export const metadata = pageMetadata("masaze-relaksacyjne", "/masaze-relaksacyjne/");

export default function MassagePage() {
  return (
    <TreatmentPageView
      page={content as TreatmentPage}
      current="/masaze-relaksacyjne/"
      title="Masaże relaksacyjne"
      lead="Relaksacyjny masaż ciała, balijski masaż całego ciała, rytuał gorącymi kamieniami, Lekkie nogi oraz Maternity – masaż dla kobiet w ciąży i karmiących piersią."
    />
  );
}
