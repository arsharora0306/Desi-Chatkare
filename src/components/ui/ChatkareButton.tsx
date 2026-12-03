"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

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
  red: "bg-chatkare-red text-white hover:bg-[#d32524]",
  yellow: "bg-mango-yellow text-[#1A1A1A] hover:bg-[#eab015]",
  orange: "bg-masala-orange text-white hover:bg-[#ec6300]",
  cream: "bg-warm-cream text-charcoal-ink hover:bg-pure-white",
  dark: "bg-charcoal-ink text-warm-cream hover:opacity-90",
};

const SIZE_CLASSES: Record<ChatkareButtonSize, string> = {
  sm: "px-4 py-2 text-sm gap-2",
  md: "px-6 py-3 text-base gap-2.5",
  lg: "px-8 py-4 text-lg gap-3",
};

const MAGNETIC_SPRING = { stiffness: 320, damping: 22, mass: 0.4 };

/**
 * Tactile neo-brutalist pill button with magnetic cursor-pull physics on desktop
 * (`pointer: fine`) and snappy offset-shadow hover lift.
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
  const ref = useRef<HTMLElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, MAGNETIC_SPRING);
  const y = useSpring(rawY, MAGNETIC_SPRING);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (disabled || e.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    rawX.set(dx);
    rawY.set(dy);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const baseClasses = [
    "inline-flex items-center justify-center rounded-full font-display font-bold tracking-tight",
    "border-[1.5px] border-charcoal-ink shadow-[4px_4px_0px_var(--card-shadow)]",
    "cursor-pointer select-none transition-colors duration-150",
    "hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_var(--card-shadow)]",
    "active:translate-x-[1px] active:translate-y-[1px] active:shadow-[2px_2px_0px_var(--card-shadow)]",
    "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-mango-yellow/60",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");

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
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ x, y }}
        whileTap={disabled ? undefined : { scale: 0.985 }}
        aria-label={ariaLabel}
        className={baseClasses}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ x, y }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      aria-label={ariaLabel}
      className={baseClasses}
    >
      {content}
    </motion.button>
  );
}
