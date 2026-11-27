import content from "@content/modelowanie-sylwetki.json";
import { TreatmentPageView } from "@/components/content/TreatmentPageView";
import { pageMetadata, type TreatmentPage } from "@/lib/content";

export const metadata = pageMetadata("modelowanie-sylwetki", "/modelowanie-sylwetki/");

export default function BodyPage() {
  return (
    <TreatmentPageView
      page={content as TreatmentPage}
      current="/modelowanie-sylwetki/"
      title="Modelowanie sylwetki"
      lead="Masaż bańką chińską, masaż sportowy, fala uderzeniowa na cellulit połączona z masażem oraz TR-Therapy Beauty – zabiegi wspierające wysmuklenie sylwetki."
    />
  );
}
