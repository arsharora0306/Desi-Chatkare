"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

export type ChatkareButtonVariant =
  | "red"
  | "yellow"
  | "orange"
  | "cream"
  | "dark";

export type ChatkareButtonSize = "sm" | "md" | "lg";

export interface ChatkareButtonProps {
  children: ReactNode;
  variant?: ChatkareButtonVariant;
  size?: ChatkareButtonSize;
  icon?: ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

const VARIANT_CLASSES: Record<ChatkareButtonVariant, string> = {
  red: "bg-chatkare-red text-pure-white hover:bg-[#d32524]",
  yellow: "bg-mango-yellow text-charcoal-ink hover:bg-[#f2ae00]",
  orange: "bg-masala-orange text-pure-white hover:bg-[#ec6300]",
  cream: "bg-warm-cream text-charcoal-ink hover:bg-pure-white",
  dark: "bg-charcoal-ink text-warm-cream hover:bg-[#2a2421]",
};

const SIZE_CLASSES: Record<ChatkareButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-3 text-base gap-2.5",
  lg: "px-8 py-4 text-lg gap-3",
};

const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 450,
  damping: 24,
};

/**
 * Tactile pop-art button with thick Charcoal Ink border, hard offset shadow,
 * and Motion spring hover/tap physics.
 */
export function ChatkareButton({
  children,
  variant = "red",
  size = "md",
  icon,
  href,
  external = false,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  ariaLabel,
}: ChatkareButtonProps) {
  const baseClasses = [
    "inline-flex items-center justify-center rounded-full font-display font-extrabold tracking-wide uppercase",
    "border-[3px] border-charcoal-ink shadow-[5px_5px_0px_#181412]",
    "cursor-pointer select-none transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps = disabled
    ? {}
    : {
        whileHover: { x: -2, y: -2, boxShadow: "7px 7px 0px #181412" },
        whileTap: { x: 3, y: 3, boxShadow: "2px 2px 0px #181412" },
        transition: SPRING_TRANSITION,
      };

  const content = (
    <>
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      <span>{children}</span>
    </>
  );

  if (href) {
    const isExternal = external || href.startsWith("http");
    return (
      <motion.a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick}
        aria-label={ariaLabel}
        className={baseClasses}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={baseClasses}
      {...motionProps}
    >
      {content}
    </motion.button>
  );
}
