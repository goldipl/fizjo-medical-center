import Image from "next/image";
import { site } from "@/lib/site";

// Logo z pliku FizjoMedica_logo.svg (warianty generuje scripts/generate-brand.mjs).
export function Logo({ variant = "color", className }: { variant?: "color" | "inverse"; className?: string }) {
  return (
    <Image
      src={variant === "inverse" ? "/brand/fizjomedica-logo-inverse.svg" : "/brand/fizjomedica-logo.svg"}
      alt={site.name}
      width={582}
      height={162}
      unoptimized
      loading="eager"
      className={className}
    />
  );
}
