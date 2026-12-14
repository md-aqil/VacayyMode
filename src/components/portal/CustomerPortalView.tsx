"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { StateModal, StatePanel } from "@/components/ui";

function CustomerPortalContent({
  activeTab,
}: {
  activeTab: "bookings" | "quotations" | "rewards";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { bookings, cancelBooking, formatPrice, user, loginAs, logout, quoteItems, setCheckoutDraft } =
    useStorefront();

  const isEmptyPreview = searchParams.get("empty") === "1";
  const isLoyaltyDisabled = searchParams.get("loyalty") === "disabled";
  const requiresAuthNotice = searchParams.get("auth") === "required";
  const cancelOverride = searchParams.get("cancel");

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [cancelTargetRef, setCancelTargetRef] = useState<string | null>(null);
  const [amendTargetRef, setAmendTargetRef] = useState<string | null>(null);
  const [amendDates, setAmendDates] = useState("20 Jan – 25 Jan 2026");
  const [amendNotes, setAmendNotes] = useState("");
  const [amendSubmitted, setAmendSubmitted] = useState(false);
  const [resentMsg, setResentMsg] = useState<string | null>(null);

  const visibleBookings = isEmptyPreview
    ? []
    : bookings.filter((b) => statusFilter === "All" || b.status === statusFilter);

  const selectedCancelBooking = bookings.find((b) => b.ref === cancelTargetRef);
  const cancelMode: "free" | "penalty" | "nonrefundable" =
    cancelOverride === "nonrefundable"
      ? "nonrefundable"
      : cancelOverride === "penalty"
      ? "penalty"
      : selectedCancelBooking?.cancellationPolicy.toLowerCase().includes("non-refundable")
      ? "nonrefundable"
      : selectedCancelBooking?.cancellationPolicy.toLowerCase().includes("penalty")
      ? "penalty"
      : "free";

  const statusPillClass = (status: string) => {
    if (status === "Confirmed") return "bg-emerald-tint text-on-emerald-tint";
    if (status === "Pending") return "bg-amber-tint text-on-amber-tint";
    return "bg-crimson-tint text-on-crimson-tint";
  };

  const handleConvertQuote = (title: string, subtitle: string, priceThb: number) => {
    const base = Math.round(priceThb * 0.885);
    setCheckoutDraft({
      type: "HOTEL",
      title,
      subtitle,
      dates: "14 Jan – 19 Jan 2026 (5 Nights)",
      checkIn: "14 Jan 2026 (15:00)",
      checkOut: "19 Jan 2026 (12:00)",
      guestsSummary: "2 Adults",
      cancellationNote: "Free Cancellation before 12 Jan",
      baseFareThb: base,
      taxesThb: priceThb - base,
      image: "/images/hotel-riverside-pool.jpg",
    });
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* GLOBAL HEADER + SHARED PORTAL SUB-NAV */}
      <header className="sticky top-0 z-40 w-full bg-deep-ocean-teal text-on-primary shadow-md">
        <div className="w-full portal-container mx-auto py-sm flex items-center justify-between gap-md">
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo surface="dark" size="md" />
          </Link>

          <div className="flex items-center gap-md">
            <span className="hidden sm:inline font-label text-label-md text-surface-tint">
              {user?.name || "Thanawat Srisai"} • {user?.role === "B2B_AGENT" ? "B2B Partner" : "Traveler"}
            </span>
            <Link
              href="/login"
              onClick={() => logout()}
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface text-deep-ocean-teal hover:bg-surface-tint"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                logout
              </span>
              <span className="font-label text-label-md">Sign Out</span>
            </Link>
          </div>
        </div>

        <nav aria-label="Portal navigation" className="bg-surface border-b border-ice-border text-deep-slate">
          <div className="w-full portal-container mx-auto flex flex-wrap items-center gap-lg">
            <Link
              href="/my-bookings"
              className={
                activeTab === "bookings"
                  ? "py-md border-b-2 border-deep-ocean-teal text-deep-ocean-teal"
                  : "py-md border-b-2 border-transparent text-muted-slate hover:text-deep-slate"
              }
            >
              <span className="font-label text-label-lg">My Bookings</span>
            </Link>
            <Link
              href="/quotations"
              className={
                activeTab === "quotations"
                  ? "py-md border-b-2 border-deep-ocean-teal text-deep-ocean-teal"
                  : "py-md border-b-2 border-transparent text-muted-slate hover:text-deep-slate"
              }
            >
              <span className="font-label text-label-lg">Saved Quotations</span>
            </Link>
            <Link
              href="/rewards"
              className={
                activeTab === "rewards"
                  ? "py-md border-b-2 border-deep-ocean-teal text-deep-ocean-teal"
                  : "py-md border-b-2 border-transparent text-muted-slate hover:text-deep-slate"
              }
            >
              <span className="font-label text-label-lg">Loyalty Rewards</span>
            </Link>
            <Link
              href="/agent/statements"
              className="py-md border-b-2 border-transparent text-muted-slate hover:text-deep-ocean-teal"
            >
              <span className="font-label text-label-lg">B2B Agent Portal →</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full portal-container mx-auto py-xl flex flex-col gap-xl">
        {requiresAuthNotice ? (
          <StatePanel
            icon="lock"
            eyebrow="Session Expired • Sign In Required"
            title="Sign in to view your bookings, quotes, and rewards."
            description="For your security, customer itineraries, tax invoices, and PointPlus rewards balances require an active session. Have just a confirmation number? Use Find My Booking instead."
            tone="teal"
            primaryAction={{
              label: "Sign In or Use OTP",
              href: "/login",
              icon: "login",
            }}
            secondaryAction={{
              label: "Lookup Booking as Guest",
              href: "/find-booking",
              icon: "confirmation_number",
            }}
          >
            <div className="pt-sm">
              <button
                type="button"
                onClick={() => {
                  loginAs("B2C_CUSTOMER");
                  router.replace(activeTab === "bookings" ? "/my-bookings" : activeTab === "quotations" ? "/quotations" : "/rewards");
                }}
                className="font-label text-label-md text-deep-ocean-teal hover:underline"
              >
                Or continue with Demo Traveler Session →
              </button>
            </div>
          </StatePanel>
        ) : (
        <>
        {activeTab === "bookings" && (
          <section className="flex flex-col gap-lg">
            <div className="flex flex-wrap items-center justify-between gap-md">
              <div>
                <h1 className="font-headline text-headline-md text-deep-slate">My Bookings</h1>
                <p className="font-body text-body-md text-muted-slate">
                  Manage upcoming stays, download unified vouchers, or request cancellations.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-xs">
                {["All", "Confirmed", "Pending", "Cancelled", "Refunded"].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={
                      statusFilter === st
                        ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                        : "px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate"
                    }
                  >
                    <span className="font-label text-label-md">{st}</span>
                  </button>
                ))}
              </div>
            </div>

            {amendSubmitted && (
              <div className="p-md rounded-sm bg-emerald-tint text-on-emerald-tint font-body text-body-md">
                Amendment request logged for concierge review. Updated confirmation will arrive by email within 2 hours.
              </div>
            )}

            {visibleBookings.length === 0 ? (
              <StatePanel
                icon="confirmation_number"
                eyebrow={statusFilter !== "All" && !isEmptyPreview ? `No ${statusFilter} Trips` : "No Bookings Yet"}
                title={
                  statusFilter !== "All" && !isEmptyPreview
                    ? `You have no bookings marked "${statusFilter}".`
                    : "Your upcoming Thailand trips will appear here."
                }
                description={
                  statusFilter !== "All" && !isEmptyPreview
                    ? "Switch back to All Bookings or look up an older booking made as a guest using your booking reference and email."
                    : "Book a curated resort or holiday package to unlock instant Voucher + Tax Invoice PDFs and earn PointPlus rewards."
                }
                tone="teal"
                compact
                primaryAction={
                  statusFilter !== "All" && !isEmptyPreview
                    ? { label: "Show All Bookings", onClick: () => setStatusFilter("All"), icon: "list" }
                    : { label: "Explore Hotels", href: "/hotels/search", icon: "hotel" }
                }
                secondaryAction={{ label: "Find Existing Booking", href: "/find-booking", icon: "search" }}
              />
            ) : (
            visibleBookings.map((b) => (
              <article
                key={b.ref}
                className="bg-surface rounded-md border border-ice-border p-lg flex flex-col lg:flex-row lg:items-center justify-between gap-lg"
              >
                <div className="flex items-start gap-md">
                  <img src={b.image} alt={b.title} className="w-24 h-20 object-cover rounded-sm shrink-0" />
                  <div className="flex flex-col gap-xs">
                    <div className="flex flex-wrap items-center gap-sm">
                      <span className="font-label text-label-sm text-muted-slate tabular-nums">{b.ref}</span>
                      <span className={`px-sm py-xs rounded-full ${statusPillClass(b.status)}`}>
                        <span className="font-label text-label-sm">{b.status}</span>
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-deep-slate">{b.title}</h2>
                    <p className="font-body text-body-md text-muted-slate">
                      {b.dates} • {b.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-sm">
                  <span className="font-headline text-headline-sm text-deep-slate tabular-nums">
                    {formatPrice(b.totalThb)}
                  </span>
                  <div className="flex flex-wrap items-center gap-xs">
                    <Link
                      href={`/bookings/${b.ref}/confirmation`}
                      className="px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                    >
                      <span className="font-label text-label-md">View Voucher &amp; Invoice</span>
                    </Link>
                    {b.status === "Confirmed" && (
                      <button
                        type="button"
                        onClick={() => {
                          setAmendSubmitted(false);
                          setAmendTargetRef(b.ref);
                        }}
                        className="px-md py-xs rounded-full border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint"
                      >
                        <span className="font-label text-label-md">Reschedule / Amend</span>
                      </button>
                    )}
                    {b.status !== "Cancelled" && (
                      <button
                        type="button"
                        onClick={() => setCancelTargetRef(b.ref)}
                        className="px-md py-xs rounded-full border border-crimson text-crimson hover:bg-crimson-tint"
                      >
                        <span className="font-label text-label-md">Cancel Booking</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))
            )}
          </section>
        )}

        {activeTab === "quotations" && (
          <section className="flex flex-col gap-lg">
            <div>
              <h1 className="font-headline text-headline-md text-deep-slate">Saved Hotel Quotations</h1>
              <p className="font-body text-body-md text-muted-slate">
                Review client proposals, resend PDFs, or convert an approved quote into a live booking.
              </p>
            </div>

            {resentMsg && (
              <div className="p-md rounded-sm bg-emerald-tint text-on-emerald-tint font-body text-body-md">
                {resentMsg}
              </div>
            )}

            {isEmptyPreview || quoteItems.length === 0 ? (
              <StatePanel
                icon="request_quote"
                eyebrow="No Saved Quotations"
                title="You haven’t built any hotel proposals yet."
                description="Open any hotel’s room rates and click “Add to Quote” to assemble multi-room proposals and email shareable PDF quotes."
                tone="teal"
                compact
                primaryAction={{ label: "Browse Hotels to Quote", href: "/hotels/search", icon: "hotel" }}
                secondaryAction={{ label: "Preview Sample Shared Quote", href: "/quotes/QT-2026-309", icon: "open_in_new" }}
              />
            ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
              <article className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-muted-slate tabular-nums">QT-2026-309</span>
                  <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                    <span className="font-label text-label-sm">Sent</span>
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-deep-slate">
                    Avani+ Riverside Bangkok ({quoteItems.length || 2} Rooms)
                  </h2>
                  <p className="font-body text-body-md text-muted-slate">
                    14 Jan – 19 Jan 2026 • Recipient: client.vip@bangkokcorp.th
                  </p>
                </div>
                <div className="pt-sm border-t border-ice-border flex flex-wrap items-center justify-between gap-sm">
                  <span className="font-headline text-title-lg text-deep-slate tabular-nums">
                    {formatPrice(63150)}
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      onClick={() => setResentMsg("Quote QT-2026-309 resent to client.vip@bangkokcorp.th")}
                      className="px-md py-xs rounded-full border border-deep-ocean-teal text-deep-ocean-teal"
                    >
                      <span className="font-label text-label-md">Resend Email</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleConvertQuote(
                          "Avani+ Riverside Bangkok",
                          "Deluxe River View King + Junior Suite",
                          63150
                        )
                      }
                      className="px-md py-xs rounded-full bg-sunset-coral text-deep-slate"
                    >
                      <span className="font-label text-label-md">Convert to Booking</span>
                    </button>
                  </div>
                </div>
              </article>

              <article className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-muted-slate tabular-nums">QT-2026-294</span>
                  <span className="px-sm py-xs rounded-full bg-amber-tint text-on-amber-tint">
                    <span className="font-label text-label-sm">Draft</span>
                  </span>
                </div>
                <div>
                  <h2 className="font-title text-title-lg text-deep-slate">Amari Phuket Ocean Wing Suite</h2>
                  <p className="font-body text-body-md text-muted-slate">
                    02 Feb – 06 Feb 2026 • Recipient: wedding.party@mail.com
                  </p>
                </div>
                <div className="pt-sm border-t border-ice-border flex flex-wrap items-center justify-between gap-sm">
                  <span className="font-headline text-title-lg text-deep-slate tabular-nums">
                    {formatPrice(48900)}
                  </span>
                  <div className="flex items-center gap-xs">
                    <button
                      type="button"
                      onClick={() => setResentMsg("Quote QT-2026-294 emailed to wedding.party@mail.com")}
                      className="px-md py-xs rounded-full border border-deep-ocean-teal text-deep-ocean-teal"
                    >
                      <span className="font-label text-label-md">Resend Email</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleConvertQuote("Amari Phuket", "Ocean Wing Suite (BB)", 48900)
                      }
                      className="px-md py-xs rounded-full bg-sunset-coral text-deep-slate"
                    >
                      <span className="font-label text-label-md">Convert to Booking</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
            )}
          </section>
        )}

        {activeTab === "rewards" && (
          <section className="flex flex-col gap-lg">
            <div>
              <h1 className="font-headline text-headline-md text-deep-slate">Loyalty Points Dashboard</h1>
              <p className="font-body text-body-md text-muted-slate">
                Earn PointPlus rewards on every hotel and holiday package booking.
              </p>
            </div>

            {isLoyaltyDisabled ? (
              <StatePanel
                icon="loyalty"
                eyebrow="Loyalty Temporarily Disabled"
                title="Points earning & redemption are currently paused for your tier."
                description="Loyalty rewards availability is configured per traveler and B2B agency tier (`RewardProgramConfig`). Existing earned points remain preserved until re-enabled."
                tone="amber"
                compact
                primaryAction={{ label: "Browse Hotels", href: "/hotels/search", icon: "hotel" }}
                secondaryAction={{ label: "Contact Support", href: "/contact-us", icon: "support_agent" }}
              />
            ) : (
            <>
            <div className="bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary rounded-lg p-xl shadow-ocean flex flex-col md:flex-row md:items-center justify-between gap-xl">
              <div className="flex flex-col gap-sm">
                <span className="self-start px-md py-xs rounded-full bg-amber-tint text-on-amber-tint">
                  <span className="font-label text-label-sm">
                    {isEmptyPreview ? "Starter Tier • Active" : "In-House • PointPlus Gold"}
                  </span>
                </span>
                <h2 className="font-title text-title-lg text-surface-tint">VacayyMode Rewards Card</h2>
                <p className="font-headline text-display-lg-mobile md:text-display-lg text-on-primary tabular-nums">
                  {isEmptyPreview ? "0 pts" : "14,850 pts"}
                </p>
              </div>
              <div className="bg-surface/10 border border-on-primary/20 rounded-md p-lg flex flex-col gap-xs">
                <span className="font-label text-label-md text-surface-tint">THB Value Equivalent</span>
                <span className="font-headline text-headline-md text-coral-tint tabular-nums">
                  {formatPrice(isEmptyPreview ? 0 : 1485)}
                </span>
                <span className="font-body text-body-sm text-surface-tint">Redeemable directly at checkout</span>
              </div>
            </div>

            {isEmptyPreview ? (
              <StatePanel
                icon="stars"
                eyebrow="No Points Activity Yet"
                title="Start earning rewards on your next Thailand stay."
                description="Points credit automatically upon verified booking completion and can be redeemed directly on the checkout summary sidebar."
                tone="teal"
                compact
                primaryAction={{ label: "Book First Stay", href: "/hotels/search", icon: "hotel" }}
                secondaryAction={{ label: "Explore Packages", href: "/packages", icon: "luggage" }}
              />
            ) : (
            <div className="bg-surface rounded-md border border-ice-border overflow-hidden">
              <div className="px-lg py-md bg-canvas border-b border-ice-border">
                <h3 className="font-title text-title-md text-deep-slate">Points Activity Ledger</h3>
              </div>
              <div className="divide-y divide-ice-border">
                <div className="px-lg py-md flex items-center justify-between gap-md">
                  <div>
                    <p className="font-label text-label-lg text-deep-slate">
                      Avani+ Riverside Bangkok Booking (VM-2026-849201)
                    </p>
                    <p className="font-body text-body-sm text-muted-slate">13 Dec 2026 • Earned</p>
                  </div>
                  <span className="font-headline text-title-md text-on-emerald-tint tabular-nums">+2,410 pts</span>
                </div>
                <div className="px-lg py-md flex items-center justify-between gap-md">
                  <div>
                    <p className="font-label text-label-lg text-deep-slate">
                      Checkout Redemption (VM-2026-849201)
                    </p>
                    <p className="font-body text-body-sm text-muted-slate">13 Dec 2026 • Redeemed</p>
                  </div>
                  <span className="font-headline text-title-md text-crimson tabular-nums">-1,500 pts</span>
                </div>
              </div>
            </div>
            )}
            </>
            )}
          </section>
        )}
        </>
        )}
      </main>

      {/* 3-VARIANT CANCEL BOOKING MODAL */}
      <StateModal open={!!cancelTargetRef} onClose={() => setCancelTargetRef(null)} maxWidthClass="max-w-md">
        {cancelTargetRef && (
          <div className="flex flex-col gap-md">
            <div className="flex items-center gap-sm">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  cancelMode === "free"
                    ? "bg-emerald-tint text-on-emerald-tint"
                    : cancelMode === "penalty"
                    ? "bg-amber-tint text-on-amber-tint"
                    : "bg-crimson-tint text-on-crimson-tint"
                }`}
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {cancelMode === "free" ? "verified" : cancelMode === "penalty" ? "warning" : "block"}
                </span>
              </span>
              <div>
                <p className="font-label text-label-sm text-muted-slate">{cancelTargetRef}</p>
                <h2 className="font-headline text-headline-sm text-deep-slate">
                  {cancelMode === "free"
                    ? "Free Cancellation Eligible"
                    : cancelMode === "penalty"
                    ? "Late Cancellation Penalty Applies"
                    : "Non-Refundable Booking"}
                </h2>
              </div>
            </div>

            {cancelMode === "free" && (
              <p className="font-body text-body-md text-muted-slate">
                Booking <strong>{cancelTargetRef}</strong> qualifies for 100% Free Cancellation. Full refund (
                <strong className="tabular-nums">{formatPrice(selectedCancelBooking?.totalThb || 24100)}</strong>) will
                return to your original payment method in 3–5 business days.
              </p>
            )}

            {cancelMode === "penalty" && (
              <div className="p-md rounded-sm bg-amber-tint/50 border border-warm-amber/40 flex flex-col gap-xs">
                <p className="font-body text-body-md text-deep-slate">
                  Past the free cancellation deadline. Supplier cancellation fee is <strong>15%</strong>:
                </p>
                <div className="flex justify-between font-body text-body-sm">
                  <span>Supplier Penalty</span>
                  <span className="text-crimson font-label tabular-nums">
                    -{formatPrice(Math.round((selectedCancelBooking?.totalThb || 24100) * 0.15))}
                  </span>
                </div>
                <div className="flex justify-between font-label text-label-md pt-xs border-t border-warm-amber/30">
                  <span>Net Refund Amount</span>
                  <span className="text-deep-ocean-teal tabular-nums">
                    {formatPrice(Math.round((selectedCancelBooking?.totalThb || 24100) * 0.85))}
                  </span>
                </div>
              </div>
            )}

            {cancelMode === "nonrefundable" && (
              <div className="p-md rounded-sm bg-crimson-tint/60 border border-crimson/30 font-body text-body-md text-on-crimson-tint">
                This rate was booked under strict <strong>Non-Refundable</strong> terms and cannot be self-cancelled
                online. Contact our 24/7 concierge desk if you need a medical or force-majeure exception request.
              </div>
            )}

            <div className="flex items-center justify-end gap-sm pt-sm">
              <button
                type="button"
                onClick={() => setCancelTargetRef(null)}
                className="px-md py-sm rounded-full border border-ice-border text-deep-slate font-label text-label-md"
              >
                Keep Booking
              </button>
              {cancelMode === "nonrefundable" ? (
                <Link
                  href="/contact-us"
                  className="px-md py-sm rounded-full bg-deep-ocean-teal text-white font-label text-label-md"
                >
                  Request Concierge Exception
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    cancelBooking(cancelTargetRef);
                    setCancelTargetRef(null);
                  }}
                  className="px-md py-sm rounded-full bg-crimson text-on-primary font-label text-label-md"
                >
                  {cancelMode === "penalty" ? "Confirm Cancel With Fee" : "Confirm Free Cancellation"}
                </button>
              )}
            </div>
          </div>
        )}
      </StateModal>

      {/* RESCHEDULE / AMENDMENT REQUEST MODAL */}
      <StateModal open={!!amendTargetRef} onClose={() => setAmendTargetRef(null)} maxWidthClass="max-w-lg">
        {amendTargetRef && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setAmendSubmitted(true);
              setAmendTargetRef(null);
            }}
            className="flex flex-col gap-md"
          >
            <div>
              <span className="font-label text-label-sm text-deep-ocean-teal">Booking Amendment • {amendTargetRef}</span>
              <h2 className="font-headline text-headline-sm text-deep-slate">Request Date or Guest Change</h2>
              <p className="font-body text-body-sm text-muted-slate mt-xs">
                Date and traveler amendments are subject to live Hotelbeds re-pricing and hotel confirmation.
              </p>
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="amend-dates" className="font-label text-label-md text-deep-slate">
                Requested New Check-in / Check-out
              </label>
              <input
                id="amend-dates"
                type="text"
                required
                value={amendDates}
                onChange={(e) => setAmendDates(e.target.value)}
                className="vm-input px-md py-sm"
              />
            </div>
            <div className="flex flex-col gap-xs">
              <label htmlFor="amend-notes" className="font-label text-label-md text-deep-slate">
                Guest Name Correction / Special Notes
              </label>
              <textarea
                id="amend-notes"
                rows={3}
                value={amendNotes}
                onChange={(e) => setAmendNotes(e.target.value)}
                placeholder="e.g., Shift stay by +6 days or update second guest passport name..."
                className="vm-input px-md py-sm"
              />
            </div>
            <div className="flex items-center justify-end gap-sm pt-xs">
              <button
                type="button"
                onClick={() => setAmendTargetRef(null)}
                className="px-md py-sm rounded-full border border-ice-border text-deep-slate font-label text-label-md"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-lg py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white font-label text-label-md"
              >
                Submit Amendment Request
              </button>
            </div>
          </form>
        )}
      </StateModal>
    </div>
  );
}

export function CustomerPortalView(props: { activeTab: "bookings" | "quotations" | "rewards" }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas p-xl font-body text-muted-slate">Loading portal...</div>}>
      <CustomerPortalContent {...props} />
    </Suspense>
  );
}
