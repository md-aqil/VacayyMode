import React from "react";
import { cn } from "@/lib/cn";

export type ContainerVariant = "editorial" | "checkout" | "portal";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ContainerVariant;
  as?: "div" | "main" | "section" | "header";
}

const VARIANT_CLASSES: Record<ContainerVariant, string> = {
  editorial: "editorial-container",
  checkout: "checkout-container",
  portal: "portal-container",
};

export function Container({
  variant = "editorial",
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component className={cn(VARIANT_CLASSES[variant], className)} {...props}>
      {children}
    </Component>
  );
}
