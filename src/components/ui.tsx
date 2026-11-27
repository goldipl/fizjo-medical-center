import Link from "next/link";
import type { AnchorHTMLAttributes, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

// Trzy kropki w kolorach postaci z emblematu - wspolny znak nad naglowkami sekcji.
export function BrandDots({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn("inline-flex shrink-0 gap-1", className)}>
      <span className="size-2 rounded-full bg-sky" />
      <span className="size-2 rounded-full bg-leaf" />
      <span className="size-2 rounded-full bg-sun" />
    </span>
  );
}

export function Eyebrow({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[0.8rem] font-bold uppercase tracking-[0.16em]",
        light ? "text-mist" : "text-brand-2",
        className,
      )}
    >
      <BrandDots />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Heading = "h2",
  light,
  id,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  align?: "left" | "center";
  as?: ElementType;
  light?: boolean;
  id?: string;
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn(centered && "mx-auto max-w-3xl text-center", className)}>
      {eyebrow && (
        <Eyebrow light={light} className={centered ? "justify-center" : undefined}>
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        id={id}
        className={cn(
          "mt-3 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Heading>
      {lead && (
        <p className={cn("mt-4 text-lg leading-relaxed", light ? "text-white/80" : "text-muted", centered && "mx-auto max-w-2xl")}>
          {lead}
        </p>
      )}
    </div>
  );
}

const buttonVariants = {
  primary:
    "bg-accent text-white shadow-[0_10px_24px_-10px_rgb(214_18_31/0.7)] hover:bg-accent-dark hover:shadow-[0_12px_28px_-10px_rgb(214_18_31/0.8)]",
  brand: "bg-brand text-white shadow-[0_10px_24px_-12px_rgb(7_90_134/0.8)] hover:bg-navy-2",
  outline: "border border-brand/25 bg-white text-brand hover:border-brand hover:bg-tint",
  white: "bg-white text-navy hover:bg-tint",
  ghost: "border border-white/35 text-white hover:border-white hover:bg-white/10",
  facebook: "bg-facebook text-white hover:brightness-110",
  instagram: "bg-instagram-gradient text-white hover:brightness-110",
} as const;

const buttonSizes = {
  sm: "gap-2 px-4 py-2 text-sm",
  md: "gap-2 px-5 py-3 text-[0.95rem]",
  lg: "gap-2.5 px-6 py-3.5 text-base",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

export function buttonClass(variant: keyof typeof buttonVariants = "primary", size: keyof typeof buttonSizes = "md") {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-all duration-200 active:translate-y-px",
    buttonVariants[variant],
    buttonSizes[size],
  );
}

export function ButtonLink({ href, variant = "primary", size = "md", external, className, children, ...rest }: ButtonLinkProps) {
  const classes = cn(buttonClass(variant, size), className);
  if (href.startsWith("/") && !external) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })} {...rest}>
      {children}
    </a>
  );
}

// Koncentryczne okregi - nawiazanie do okraglego emblematu z logo.
export function Rings({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={cn("pointer-events-none absolute", className)}>
      <circle cx="300" cy="300" r="298" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="236" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" />
      <circle cx="300" cy="300" r="172" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" />
    </svg>
  );
}

// Ikona w kafelku - jeden kolor marki na calej stronie (bez kolorowych wariantow).
export function IconBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn("grid size-12 shrink-0 place-items-center rounded-xl bg-tint text-brand ring-1 ring-inset ring-brand/10", className)}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
