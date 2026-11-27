import content from "@content/twarz.json";
import { TreatmentPageView } from "@/components/content/TreatmentPageView";
import { pageMetadata, type TreatmentPage } from "@/lib/content";

export const metadata = pageMetadata("twarz", "/twarz/");

export default function FacePage() {
  return (
    <TreatmentPageView
      page={content as TreatmentPage}
      current="/twarz/"
      title="Zabiegi na twarz"
      lead="Oxybrazja wodno-tlenowa OXY-O2, zabieg przeciwzmarszczkowy AgeWell, termolifting TR-Beauty oraz japoński masaż Kobido i Korugi."
    />
  );
}
