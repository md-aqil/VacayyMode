import React from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant = "coral" | "teal" | "amber" | "emerald" | "crimson" | "neutral" | "glass";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const BADGE_STYLES: Record<BadgeVariant, string> = {
  coral: "bg-sunset-coral text-white",
  teal: "bg-surface-tint text-on-surface-tint border border-ice-border",
  amber: "bg-amber-tint text-on-amber-tint",
  emerald: "bg-emerald-tint text-on-emerald-tint",
  crimson: "bg-crimson-tint text-on-crimson-tint",
  neutral: "bg-surface border border-ice-border text-muted-slate",
  glass: "bg-white/15 backdrop-blur-md border border-white/30 text-white",
};

export function Badge({ variant = "teal", className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-xs px-sm py-xs rounded-full font-label text-label-sm",
        BADGE_STYLES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
