import { cn } from "#shared/utils";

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

export type ButtonVariant = keyof typeof buttonVariants;
export type ButtonSize = keyof typeof buttonSizes;

export function buttonClass(variant: ButtonVariant = "primary", size: ButtonSize = "md") {
  return cn(
    "inline-flex cursor-pointer items-center justify-center rounded-full font-semibold transition-all duration-200 active:translate-y-px",
    buttonVariants[variant],
    buttonSizes[size],
  );
}
