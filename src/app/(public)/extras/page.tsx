"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Badge, type BadgeVariant, buttonClasses } from "@/components/ui";

interface ExtraScreenItem {
  title: string;
  route: string;
  category:
    | "System & Errors"
    | "Hotels & Packages"
    | "Checkout Recovery"
    | "Customer Portal"
    | "B2B Agent & Auth"
    | "Shared Quotes";
  tone: BadgeVariant;
  icon: string;
  description: string;
}

const EXTRA_SCREENS: ExtraScreenItem[] = [
  // System & Errors
  {
    title: "Branded 404 Page",
    route: "/nonexistent-island-page",
    category: "System & Errors",
    tone: "teal",
    icon: "explore_off",
    description: "Catch-all route when a link or slug doesn’t exist, with destination search bar and quick navigation.",
  },
  {
    title: "Maintenance & Inventory Sync",
    route: "/maintenance",
    category: "System & Errors",
    tone: "amber",
    icon: "engineering",
    description: "Planned downtime notice during Hotelbeds allotment sync windows, keeping Find My Booking accessible.",
  },
  {
    title: "Hotel Not Found / Inactive Code",
    route: "/hotels/INVALID-CODE",
    category: "System & Errors",
    tone: "teal",
    icon: "domain_disabled",
    description: "Shown when a retired or unknown hotel code is visited instead of silently falling back.",
  },
  {
    title: "Holiday Package Not Found",
    route: "/packages/unknown-thailand-tour",
    category: "System & Errors",
    tone: "teal",
    icon: "luggage",
    description: "Shown when a seasonal itinerary URL is inactive or removed.",
  },
  {
    title: "Booking Confirmation Not Found",
    route: "/bookings/VM-INVALID-999/confirmation",
    category: "System & Errors",
    tone: "crimson",
    icon: "receipt_long",
    description: "Strict privacy guard when a booking reference is invalid or unverified, redirecting to Find My Booking.",
  },

  // Hotels & Packages
  {
    title: "Hotel Sold Out For Dates",
    route: "/hotels/AVANI-BKK-002?state=soldout",
    category: "Hotels & Packages",
    tone: "amber",
    icon: "event_busy",
    description: "Displayed when live Hotelbeds availability returns zero rooms for the selected check-in/out window.",
  },
  {
    title: "Room Rate Hold Expired Modal",
    route: "/hotels/AVANI-BKK-002?state=expired",
    category: "Hotels & Packages",
    tone: "amber",
    icon: "schedule",
    description: "20-minute room hold expiry dialog on Hotel Details prompting a fresh CheckRate call.",
  },
  {
    title: "Search 20-Min Session Expired",
    route: "/hotels/search?state=expired",
    category: "Hotels & Packages",
    tone: "amber",
    icon: "timer_off",
    description: "Locks stale search results after Redis searchSessionId TTL expires and lets users refresh live fares.",
  },
  {
    title: "Packages Empty Filter State",
    route: "/packages?budget=8000",
    category: "Hotels & Packages",
    tone: "teal",
    icon: "travel_explore",
    description: "Shown when destination, duration, or budget sliders match zero itineraries, with Reset & Concierge CTAs.",
  },

  // Checkout Recovery
  {
    title: "Empty Checkout Basket",
    route: "/checkout?state=empty",
    category: "Checkout Recovery",
    tone: "teal",
    icon: "shopping_bag",
    description: "Guard when opening /checkout directly with no active room or package selection.",
  },
  {
    title: "CheckRate Price Updated",
    route: "/checkout?state=rate-changed",
    category: "Checkout Recovery",
    tone: "amber",
    icon: "price_change",
    description: "Side-by-side price diff banner when supplier CheckRate returns a changed total before payment.",
  },
  {
    title: "Stripe Payment Declined",
    route: "/checkout?state=payment-failed",
    category: "Checkout Recovery",
    tone: "crimson",
    icon: "credit_card_off",
    description: "Card failure / 3DS cancel banner preserving all entered guest fields while offering card retry or wallet switch.",
  },
  {
    title: "Insufficient Agent Credit Wallet",
    route: "/checkout?state=insufficient-credit",
    category: "Checkout Recovery",
    tone: "crimson",
    icon: "account_balance_wallet",
    description: "Computes exact THB credit shortfall, disables Wallet Pay, and offers 1-click switch to Stripe Card.",
  },
  {
    title: "Payment Authorized — Confirming With Hotel",
    route: "/checkout?state=confirming",
    category: "Checkout Recovery",
    tone: "amber",
    icon: "hourglass_top",
    description: "Intermediate UNCONFIRMED state while awaiting Stripe webhook & Hotelbeds booking confirmation.",
  },
  {
    title: "Supplier Sold Out — Auto-Refund Triggered",
    route: "/checkout?state=rollback",
    category: "Checkout Recovery",
    tone: "crimson",
    icon: "currency_exchange",
    description: "High-trust rollback screen when payment succeeded but last room sold out, triggering instant refund & ops alert.",
  },
  {
    title: "Checkout Session Expired Modal",
    route: "/checkout?state=expired",
    category: "Checkout Recovery",
    tone: "amber",
    icon: "timer_off",
    description: "Blocking modal at 00:00 preventing payment submission on an expired supplier rate hold.",
  },

  // Customer Portal
  {
    title: "Portal Sign-In Required Guard",
    route: "/my-bookings?auth=required",
    category: "Customer Portal",
    tone: "teal",
    icon: "lock",
    description: "Prompt shown when unauthenticated users open /my-bookings, /quotations, or /rewards.",
  },
  {
    title: "My Bookings Empty State",
    route: "/my-bookings?empty=1",
    category: "Customer Portal",
    tone: "teal",
    icon: "confirmation_number",
    description: "Clean onboarding state for new accounts or empty status tabs with guest trip lookup CTA.",
  },
  {
    title: "Cancel Booking — Late Penalty Variant",
    route: "/my-bookings?cancel=penalty",
    category: "Customer Portal",
    tone: "amber",
    icon: "warning",
    description: "Click Cancel Booking to inspect the 15% penalty breakdown & net refund confirmation dialog.",
  },
  {
    title: "Cancel Booking — Non-Refundable Variant",
    route: "/my-bookings?cancel=nonrefundable",
    category: "Customer Portal",
    tone: "crimson",
    icon: "block",
    description: "Click Cancel Booking on a strict non-refundable rate to see self-cancel lock & concierge exception link.",
  },
  {
    title: "Saved Quotations Empty State",
    route: "/quotations?empty=1",
    category: "Customer Portal",
    tone: "teal",
    icon: "request_quote",
    description: "Empty quotes tab explaining how to add rooms from hotel details and preview shared client quotes.",
  },
  {
    title: "Rewards 0 Points Ledger",
    route: "/rewards?empty=1",
    category: "Customer Portal",
    tone: "teal",
    icon: "stars",
    description: "Starter tier 0 pts card and empty points activity ledger before first completed stay.",
  },
  {
    title: "Loyalty Program Paused / Disabled",
    route: "/rewards?loyalty=disabled",
    category: "Customer Portal",
    tone: "amber",
    icon: "loyalty",
    description: "Shown when RewardProgramConfig disables points earning/redemption for customer or agent tier.",
  },

  // B2B Agent & Auth
  {
    title: "Agent Portal Sign-In Required",
    route: "/agent/statements?status=unauthenticated",
    category: "B2B Agent & Auth",
    tone: "teal",
    icon: "business_center",
    description: "Gate protecting agency credit statements and manual contract bookings from logged-out visitors.",
  },
  {
    title: "403 Partner Role Required",
    route: "/agent/statements?status=forbidden",
    category: "B2B Agent & Auth",
    tone: "crimson",
    icon: "gpp_maybe",
    description: "Shown if a B2C Traveler tries accessing /agent/* routes instead of a verified B2B Agency.",
  },
  {
    title: "Agency TAT Verification Pending",
    route: "/agent/statements?status=pending",
    category: "B2B Agent & Auth",
    tone: "amber",
    icon: "pending_actions",
    description: "Status screen while ops reviews newly submitted TAT license & credit onboarding docs.",
  },
  {
    title: "Agency Account & Credit Suspended",
    route: "/agent/statements?status=suspended",
    category: "B2B Agent & Auth",
    tone: "crimson",
    icon: "credit_score",
    description: "Credit freeze notice directing the agency to Finance settlement while keeping Stripe Card checkout active.",
  },
  {
    title: "Empty Monthly Statement Ledger",
    route: "/agent/statements?month=October%202026",
    category: "B2B Agent & Auth",
    tone: "teal",
    icon: "receipt_long",
    description: "Clean empty state inside the Credit Wallet ledger when a selected billing month has zero entries.",
  },
  {
    title: "Expired Password Reset Link",
    route: "/reset-password?expired=1",
    category: "B2B Agent & Auth",
    tone: "amber",
    icon: "link_off",
    description: "Shown when a password-reset token has expired or been used, offering instant link resend.",
  },
  {
    title: "B2B Onboarding Pending Notice",
    route: "/reset-password?agent_pending=1",
    category: "B2B Agent & Auth",
    tone: "teal",
    icon: "verified_user",
    description: "Post-registration confirmation for new travel agencies awaiting partner approval.",
  },

  // Shared Quotes
  {
    title: "Public Shared Client Quotation",
    route: "/quotes/QT-2026-309",
    category: "Shared Quotes",
    tone: "emerald",
    icon: "description",
    description: "Public client proposal view with multi-room pricing, PDF download, and 1-click Approve & Checkout.",
  },
  {
    title: "Expired Shared Quotation",
    route: "/quotes/QT-2026-309?expired=1",
    category: "Shared Quotes",
    tone: "amber",
    icon: "event_busy",
    description: "Shown when a shared quote link passes its validity date, offering updated quote request.",
  },
];

const CATEGORIES = [
  "All",
  "System & Errors",
  "Hotels & Packages",
  "Checkout Recovery",
  "Customer Portal",
  "B2B Agent & Auth",
  "Shared Quotes",
] as const;

export default function ExtrasDirectoryPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");

  const visibleItems =
    selectedCategory === "All"
      ? EXTRA_SCREENS
      : EXTRA_SCREENS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />

      <section className="bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary py-2xl">
        <div className="w-full editorial-container mx-auto flex flex-col gap-md">
          <div className="flex flex-wrap items-center gap-xs">
            <Badge variant="glass">UX Architecture • {EXTRA_SCREENS.length} Screens</Badge>
          </div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-primary">
            All Extra Screens &amp;{" "}
            <em className="font-display italic text-coral-tint font-normal">Edge Scenarios.</em>
          </h1>
          <p className="font-body text-body-lg text-surface-tint max-w-2xl">
            Every empty state, 404/maintenance fallback, supplier rate change, payment recovery, and B2B access guard in
            the VacayyMode storefront — linked live for QA and walkthroughs.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex flex-col gap-xl">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-xs">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={
                selectedCategory === cat
                  ? "px-md py-xs rounded-full bg-deep-ocean-teal text-white font-label text-label-md shadow-sm"
                  : "px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate hover:bg-surface-tint font-label text-label-md transition-colors"
              }
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
          {visibleItems.map((item) => (
            <article
              key={`${item.title}-${item.route}`}
              className="bg-surface rounded-md border border-ice-border p-lg flex flex-col justify-between gap-md shadow-sm hover:shadow-ocean transition-shadow duration-card-hover"
            >
              <div className="flex flex-col gap-sm">
                <div className="flex items-center justify-between gap-sm">
                  <span className="w-10 h-10 rounded-full bg-surface-tint text-deep-ocean-teal flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <Badge variant={item.tone}>{item.category}</Badge>
                </div>

                <h2 className="font-title text-title-lg text-deep-slate text-balance">{item.title}</h2>
                <code className="self-start px-sm py-xs rounded-sm bg-canvas border border-ice-border text-[12px] text-deep-ocean-teal break-all">
                  {item.route}
                </code>
                <p className="font-body text-body-md text-muted-slate text-pretty">{item.description}</p>
              </div>

              <div className="pt-sm border-t border-ice-border flex justify-end">
                <Link href={item.route} className={buttonClasses({ variant: "primary", size: "sm" })}>
                  <span>Open Screen</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
