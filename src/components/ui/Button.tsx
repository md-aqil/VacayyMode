import React from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "glass" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-[0_10px_25px_-5px_rgba(255,90,54,0.45)]",
  secondary:
    "bg-deep-ocean-teal hover:bg-midnight-lagoon text-on-primary shadow-sm",
  outline:
    "bg-surface border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint",
  glass:
    "bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white",
  ghost:
    "bg-canvas border border-ice-border text-deep-slate hover:bg-surface-tint",
  danger:
    "bg-crimson hover:opacity-95 text-on-primary",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "px-md py-xs text-label-md",
  md: "px-lg py-sm text-label-md",
  lg: "px-xl py-md text-label-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return cn(
    "inline-flex items-center justify-center gap-xs rounded-full font-label transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </button>
  );
}
