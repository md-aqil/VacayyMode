"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";

export function CustomerPortalView({
  activeTab,
}: {
  activeTab: "bookings" | "quotations" | "rewards";
}) {
  const router = useRouter();
  const { bookings, cancelBooking, formatPrice, user, logout, quoteItems, setCheckoutDraft } =
    useStorefront();

  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [cancelTargetRef, setCancelTargetRef] = useState<string | null>(null);
  const [resentMsg, setResentMsg] = useState<string | null>(null);

  const visibleBookings = bookings.filter(
    (b) => statusFilter === "All" || b.status === statusFilter
  );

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

            {visibleBookings.map((b) => (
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
            ))}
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

            <div className="bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary rounded-lg p-xl shadow-ocean flex flex-col md:flex-row md:items-center justify-between gap-xl">
              <div className="flex flex-col gap-sm">
                <span className="self-start px-md py-xs rounded-full bg-amber-tint text-on-amber-tint">
                  <span className="font-label text-label-sm">In-House • PointPlus Gold</span>
                </span>
                <h2 className="font-title text-title-lg text-surface-tint">VacayyMode Rewards Card</h2>
                <p className="font-headline text-display-lg-mobile md:text-display-lg text-on-primary tabular-nums">
                  14,850 pts
                </p>
              </div>
              <div className="bg-surface/10 border border-on-primary/20 rounded-md p-lg flex flex-col gap-xs">
                <span className="font-label text-label-md text-surface-tint">THB Value Equivalent</span>
                <span className="font-headline text-headline-md text-coral-tint tabular-nums">
                  {formatPrice(1485)}
                </span>
                <span className="font-body text-body-sm text-surface-tint">Redeemable directly at checkout</span>
              </div>
            </div>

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
          </section>
        )}
      </main>

      {/* CANCEL BOOKING CONFIRMATION MODAL */}
      {cancelTargetRef && (
        <div className="fixed inset-0 z-50 bg-midnight-lagoon/65 flex items-center justify-center p-lg">
          <div className="bg-surface rounded-md border border-ice-border max-w-md w-full p-xl shadow-ocean flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-deep-slate">Cancel Booking?</h2>
            <p className="font-body text-body-md text-muted-slate">
              Booking <strong>{cancelTargetRef}</strong> qualifies for Free Cancellation. A full refund will be issued to your original payment method within 3–5 business days.
            </p>
            <div className="flex items-center justify-end gap-sm pt-sm">
              <button
                type="button"
                onClick={() => setCancelTargetRef(null)}
                className="px-md py-sm rounded-full border border-ice-border text-deep-slate"
              >
                <span className="font-label text-label-md">Keep Booking</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  cancelBooking(cancelTargetRef);
                  setCancelTargetRef(null);
                }}
                className="px-md py-sm rounded-full bg-crimson text-on-primary"
              >
                <span className="font-label text-label-md">Confirm Cancellation</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
