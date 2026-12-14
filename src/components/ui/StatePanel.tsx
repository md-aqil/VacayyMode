"use client";

import Link from "next/link";
import React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Badge, type BadgeVariant } from "./Badge";
import { Button, buttonClasses, type ButtonVariant } from "./Button";
import { cn } from "@/lib/cn";
import { EASE_LUXURY, modalCardVariants } from "@/lib/motion";

export type StateTone = "teal" | "coral" | "amber" | "crimson" | "emerald";

export interface StateAction {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: string;
  variant?: ButtonVariant;
  disabled?: boolean;
}

export interface StateMetaItem {
  label: string;
  value: string;
}

interface StatePanelProps {
  icon: string;
  eyebrow?: string;
  title: string;
  description: string;
  tone?: StateTone;
  compact?: boolean;
  fullHeight?: boolean;
  badgeVariant?: BadgeVariant;
  meta?: StateMetaItem[];
  primaryAction?: StateAction;
  secondaryAction?: StateAction;
  children?: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<
  StateTone,
  {
    ringBg: string;
    ringText: string;
    topGlow: string;
    badge: BadgeVariant;
  }
> = {
  teal: {
    ringBg: "bg-surface-tint border border-deep-ocean-teal/15",
    ringText: "text-deep-ocean-teal",
    topGlow: "from-[#004668]/8 via-transparent to-transparent",
    badge: "teal",
  },
  coral: {
    ringBg: "bg-coral-tint border border-sunset-coral/20",
    ringText: "text-on-coral-tint",
    topGlow: "from-[#FF5A36]/10 via-transparent to-transparent",
    badge: "coral",
  },
  amber: {
    ringBg: "bg-amber-tint border border-warm-amber/25",
    ringText: "text-on-amber-tint",
    topGlow: "from-[#F59E0B]/10 via-transparent to-transparent",
    badge: "amber",
  },
  crimson: {
    ringBg: "bg-crimson-tint border border-crimson/20",
    ringText: "text-on-crimson-tint",
    topGlow: "from-[#DC2626]/8 via-transparent to-transparent",
    badge: "crimson",
  },
  emerald: {
    ringBg: "bg-emerald-tint border border-emerald-green/25",
    ringText: "text-on-emerald-tint",
    topGlow: "from-[#10B981]/10 via-transparent to-transparent",
    badge: "emerald",
  },
};

function ActionControl({
  action,
  defaultVariant,
}: {
  action: StateAction;
  defaultVariant: ButtonVariant;
}) {
  const variant = action.variant || defaultVariant;
  const content = (
    <>
      {action.icon && (
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          {action.icon}
        </span>
      )}
      <span>{action.label}</span>
    </>
  );

  if (action.href) {
    return (
      <Link href={action.href} className={buttonClasses({ variant, size: "md" })}>
        {content}
      </Link>
    );
  }

  return (
    <Button variant={variant} size="md" onClick={action.onClick} disabled={action.disabled}>
      {content}
    </Button>
  );
}

/** Shared coastal-luxury empty, error, recovery, and status panel. */
export function StatePanel({
  icon,
  eyebrow,
  title,
  description,
  tone = "teal",
  compact = false,
  fullHeight = false,
  badgeVariant,
  meta,
  primaryAction,
  secondaryAction,
  children,
  className,
}: StatePanelProps) {
  const styles = TONE_MAP[tone];

  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: EASE_LUXURY }}
      className={cn(
        "relative overflow-hidden bg-surface rounded-lg border border-ice-border shadow-ocean text-center flex flex-col items-center justify-center",
        compact ? "p-lg sm:p-xl gap-md" : "p-xl sm:p-2xl gap-lg",
        fullHeight && "min-h-[420px]",
        className
      )}
    >
      {/* Soft top horizon gradient */}
      <div className={cn("pointer-events-none absolute inset-0 bg-gradient-to-b", styles.topGlow)} aria-hidden="true" />

      {/* Subtle dotted travel path watermark */}
      <svg
        className="pointer-events-none absolute right-6 top-6 w-36 h-24 opacity-15 text-deep-ocean-teal hidden sm:block"
        viewBox="0 0 180 100"
        fill="none"
        aria-hidden="true"
      >
        <path d="M10 80 C 60 25, 115 65, 165 18" stroke="currentColor" strokeWidth="2" strokeDasharray="5 6" />
        <circle cx="165" cy="18" r="3.5" fill="currentColor" />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-md max-w-xl w-full mx-auto">
        <div
          className={cn(
            "rounded-full flex items-center justify-center shrink-0",
            compact ? "w-14 h-14" : "w-16 h-16",
            styles.ringBg,
            styles.ringText
          )}
        >
          <span
            className={cn("material-symbols-outlined", compact ? "text-[26px]" : "text-[32px]")}
            aria-hidden="true"
          >
            {icon}
          </span>
        </div>

        {eyebrow && <Badge variant={badgeVariant || styles.badge}>{eyebrow}</Badge>}

        <div className="flex flex-col gap-xs">
          <h2
            className={cn(
              "font-headline text-deep-slate text-balance",
              compact ? "text-headline-sm" : "text-headline-md sm:text-[30px] sm:leading-[38px]"
            )}
          >
            {title}
          </h2>
          <p className="font-body text-body-md text-muted-slate text-pretty leading-relaxed">{description}</p>
        </div>

        {meta && meta.length > 0 && (
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-sm pt-xs text-left">
            {meta.map((item) => (
              <div key={item.label} className="rounded-sm bg-canvas border border-ice-border px-md py-sm">
                <p className="font-label text-label-sm text-muted-slate">{item.label}</p>
                <p className="font-title text-body-md text-deep-slate tabular-nums">{item.value}</p>
              </div>
            ))}
          </div>
        )}

        {children && <div className="w-full">{children}</div>}

        {(primaryAction || secondaryAction) && (
          <div className="flex flex-wrap items-center justify-center gap-sm pt-xs">
            {primaryAction && <ActionControl action={primaryAction} defaultVariant="primary" />}
            {secondaryAction && <ActionControl action={secondaryAction} defaultVariant="outline" />}
          </div>
        )}
      </div>
    </motion.section>
  );
}

interface StateModalProps {
  open: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
  closeLabel?: string;
}

/** Accessible frosted-backdrop dialog for session locks, cancellations, and amendments. */
export function StateModal({
  open,
  onClose,
  children,
  maxWidthClass = "max-w-lg",
  closeLabel = "Close dialog",
}: StateModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-deep-slate/65 backdrop-blur-sm flex items-center justify-center p-md"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            variants={modalCardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              "relative w-full bg-surface rounded-lg border border-ice-border shadow-ocean-lg p-xl",
              maxWidthClass
            )}
          >
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label={closeLabel}
                className="absolute top-md right-md w-9 h-9 rounded-full bg-canvas border border-ice-border text-muted-slate hover:text-deep-slate hover:bg-surface-tint flex items-center justify-center transition-colors"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  close
                </span>
              </button>
            )}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
