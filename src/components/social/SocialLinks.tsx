import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { FacebookIcon, InstagramIcon } from "../Icons";

export const socials = [
  { key: "facebook", ...site.social.facebook, Icon: FacebookIcon, brandBg: "bg-facebook" },
  { key: "instagram", ...site.social.instagram, Icon: InstagramIcon, brandBg: "bg-instagram-gradient" },
] as const;

const iconVariants = {
  topbar: "size-7 bg-white/10 text-white hover:bg-white hover:text-navy",
  light: "size-10 bg-tint text-brand hover:bg-brand hover:text-white",
  dark: "size-10 bg-white/10 text-white hover:bg-white hover:text-navy",
  brand: "size-11 text-white shadow-soft hover:-translate-y-0.5",
} as const;

// Okragle ikony z linkami do profili.
export function SocialIconLinks({ variant = "light", className }: { variant?: keyof typeof iconVariants; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {socials.map(({ key, label, handle, url, Icon, brandBg }) => (
        <li key={key}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}: ${handle} (otwiera się w nowej karcie)`}
            title={`${label} – ${handle}`}
            className={cn(
              "grid place-items-center rounded-full transition-all duration-200",
              iconVariants[variant],
              variant === "brand" && brandBg,
            )}
          >
            <Icon className={variant === "topbar" ? "size-3.5" : "size-[1.15rem]"} />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Duze przyciski z nazwa profilu - do stopki, kontaktu i menu mobilnego.
// Domyslnie jedna kolumna (pelna nazwa profilu); w szerokich miejscach przekaz np. className="sm:grid-cols-2".
export function SocialButtons({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {socials.map(({ key, label, handle, url, Icon, brandBg }) => (
        <li key={key}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "group flex items-center gap-3 rounded-2xl border p-3 pr-4 transition-all duration-200",
              tone === "dark"
                ? "border-white/15 bg-white/5 hover:border-white/40 hover:bg-white/10"
                : "border-line bg-white hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-soft",
            )}
          >
            <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl text-white", brandBg)}>
              <Icon className="size-5" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={cn("block font-bold", tone === "dark" ? "text-white" : "text-navy")}>{label}</span>
              <span className={cn("block truncate text-sm", tone === "dark" ? "text-white/65" : "text-muted")}>{handle}</span>
            </span>
            <span className="sr-only"> (otwiera się w nowej karcie)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
