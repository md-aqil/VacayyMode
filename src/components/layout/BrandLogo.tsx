import React from "react";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  surface?: "light" | "dark";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES = {
  sm: "h-7",
  md: "h-8",
  lg: "h-9",
  xl: "h-10",
};

export function BrandLogo({
  surface = "light",
  size = "lg",
  className = "",
}: BrandLogoProps) {
  if (surface === "dark") {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-white/95 backdrop-blur-sm px-4 py-1.5 shadow-sm ring-1 ring-white/40",
          className
        )}
      >
        <img
          src="/logo-vr.svg"
          alt="VacayyMode"
          className={cn(SIZE_CLASSES[size], "w-auto object-contain")}
        />
      </span>
    );
  }

  return (
    <img
      src="/logo-vr.svg"
      alt="VacayyMode"
      className={cn(SIZE_CLASSES[size], "w-auto object-contain", className)}
    />
  );
}
