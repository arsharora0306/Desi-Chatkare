import type { ReactNode } from "react";

export type PunjabiBadgeVariant =
  | "yellow"
  | "red"
  | "orange"
  | "cream"
  | "white";

export interface PunjabiBadgeProps {
  children: ReactNode;
  variant?: PunjabiBadgeVariant;
  tilt?: "left" | "right" | "none";
  icon?: ReactNode;
  className?: string;
}

const VARIANT_CLASSES: Record<PunjabiBadgeVariant, string> = {
  yellow: "bg-mango-yellow text-charcoal-ink",
  red: "bg-chatkare-red text-pure-white",
  orange: "bg-masala-orange text-pure-white",
  cream: "bg-warm-cream text-charcoal-ink",
  white: "bg-pure-white text-charcoal-ink",
};

const TILT_CLASSES: Record<NonNullable<PunjabiBadgeProps["tilt"]>, string> = {
  left: "-rotate-3",
  right: "rotate-3",
  none: "rotate-0",
};

/**
 * Playful tilted sticker badge supporting both English and Gurmukhi expressions
 * using Baloo Paaji 2 + Noto Sans Gurmukhi typography.
 */
export function PunjabiBadge({
  children,
  variant = "yellow",
  tilt = "left",
  icon,
  className = "",
}: PunjabiBadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center gap-2 rounded-full px-4 py-1.5",
        "font-gurmukhi font-extrabold text-sm sm:text-base tracking-wide",
        "border-[2.5px] border-charcoal-ink shadow-[4px_4px_0px_#181412]",
        "select-none",
        VARIANT_CLASSES[variant],
        TILT_CLASSES[tilt],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
