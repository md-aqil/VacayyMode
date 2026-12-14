"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { StatePanel } from "@/components/ui";

export default function BookingConfirmationPage() {
  const params = useParams<{ ref: string }>();
  const { bookings } = useStorefront();
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const booking = bookings.find((b) => b.ref === params.ref);

  if (!booking) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm">
          <div className="w-full checkout-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="light" />
            </Link>
            <Link href="/find-booking" className="font-label text-label-md text-deep-ocean-teal hover:underline">
              Find My Booking
            </Link>
          </div>
        </header>
        <main className="flex-1 w-full checkout-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="receipt_long"
            eyebrow="Booking Reference Not Found"
            title={`We couldn’t verify booking "${params.ref}"`}
            description="For traveler privacy, vouchers and tax invoices are only shown for authenticated owners or verified Booking Reference + Lead Email lookups."
            tone="crimson"
            meta={[
              { label: "Requested Ref", value: params.ref || "Unknown" },
              { label: "Support Line", value: "+66 0803002866" },
            ]}
            primaryAction={{ label: "Verify via Find My Booking", href: "/find-booking", icon: "search" }}
            secondaryAction={{ label: "Go to My Bookings", href: "/my-bookings", icon: "confirmation_number" }}
          />
        </main>
      </div>
    );
  }

  const handleDownloadPdf = () => {
    setToastMsg("Preparing Combined Voucher & Tax Invoice PDF — use the print dialog to save as PDF.");
    setTimeout(() => window.print(), 250);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* MINIMAL SECURE HEADER + COMPLETED STEPPER */}
      <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm no-print">
        <div className="w-full checkout-container mx-auto py-sm flex flex-wrap items-center justify-between gap-md">
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo surface="light" />
          </Link>

          <div className="flex items-center gap-sm">
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-md">Confirmed &amp; Ticketed</span>
            </span>
          </div>
        </div>

        <div className="bg-canvas border-t border-ice-border">
          <div className="w-full checkout-container mx-auto py-sm flex flex-wrap items-center justify-center gap-md md:gap-xl">
            <div className="flex items-center gap-xs">
              <span className="w-6 h-6 rounded-full bg-emerald-tint text-on-emerald-tint flex items-center justify-center">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  check
                </span>
              </span>
              <span className="font-label text-label-md text-deep-slate">1. Room/Package Selected</span>
            </div>
            <span className="hidden sm:inline text-muted-slate" aria-hidden="true">
              →
            </span>
            <div className="flex items-center gap-xs">
              <span className="w-6 h-6 rounded-full bg-emerald-tint text-on-emerald-tint flex items-center justify-center">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  check
                </span>
              </span>
              <span className="font-label text-label-md text-deep-slate">2. Guest &amp; Payment Details</span>
            </div>
            <span className="hidden sm:inline text-muted-slate" aria-hidden="true">
              →
            </span>
            <div className="flex items-center gap-xs">
              <span className="w-6 h-6 rounded-full bg-deep-ocean-teal text-on-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                  check
                </span>
              </span>
              <span className="font-label text-label-md text-deep-ocean-teal">3. Instant Voucher &amp; Invoice</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full checkout-container mx-auto py-xl flex flex-col gap-xl">
        {/* 1. CELEBRATORY EMERALD CONFIRMATION BANNER + ACTION BAR */}
        <section className="bg-emerald-tint border border-emerald-green/40 rounded-md p-lg flex flex-col lg:flex-row lg:items-center justify-between gap-lg no-print">
          <div className="flex items-start gap-md">
            <span className="w-12 h-12 rounded-full bg-emerald-green text-on-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                check_circle
              </span>
            </span>
            <div className="flex flex-col gap-xs">
              <h1 className="font-headline text-headline-sm text-on-emerald-tint">Booking Confirmed!</h1>
              <p className="font-body text-body-md text-on-emerald-tint">
                Reference: <span className="font-label tabular-nums">{booking.ref}</span> • File #:{" "}
                <span className="font-label tabular-nums">{booking.fileNumber}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-sm">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                picture_as_pdf
              </span>
              <span className="font-label text-label-md">Download Combined PDF</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-surface border border-ice-border text-deep-slate hover:bg-surface-tint transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                print
              </span>
              <span className="font-label text-label-md">Print Document</span>
            </button>
            <Link
              href="/my-bookings"
              className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Go to My Bookings</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </section>

        {toastMsg && (
          <div className="p-md rounded-sm bg-surface-tint text-on-surface-tint border border-deep-ocean-teal/20 flex items-center gap-sm no-print">
            <span className="material-symbols-outlined text-deep-ocean-teal" aria-hidden="true">
              info
            </span>
            <span className="font-body text-body-md">{toastMsg}</span>
          </div>
        )}

        {/* 2. UNIFIED SINGLE-PAGE DOCUMENT PREVIEW CARD */}
        <article className="bg-surface rounded-lg border border-ice-border shadow-ocean p-xl max-w-4xl w-full mx-auto flex flex-col gap-2xl">
          <div className="pb-lg border-b-2 border-deep-ocean-teal flex flex-wrap items-center justify-between gap-md">
            <div className="flex items-center gap-sm">
              <BrandLogo surface="light" />
              <div>
                <p className="font-body text-body-sm text-muted-slate">Luxury Thailand Travel &amp; B2B Distribution</p>
              </div>
            </div>
            <div className="text-right">
              <span className="px-md py-xs rounded-full bg-surface-tint text-on-surface-tint">
                <span className="font-label text-label-sm">UNIFIED VOUCHER &amp; TAX INVOICE</span>
              </span>
              <p className="font-body text-body-sm text-muted-slate pt-xs">Issued 14 Dec 2026</p>
            </div>
          </div>

          {/* SECTION A — BOOKING VOUCHER */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-deep-ocean-teal">
                Section A — {booking.type === "PACKAGE" ? "Holiday Package" : "Hotel"} Booking Voucher
              </h2>
              <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                <span className="font-label text-label-sm">GUARANTEED</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md p-md rounded-sm bg-canvas border border-ice-border">
              <div>
                <p className="font-label text-label-sm text-muted-slate">Voucher #</p>
                <p className="font-label text-label-lg text-deep-slate tabular-nums">
                  VM-VCH-{booking.ref.split("-")[2] || "849201"}
                </p>
              </div>
              <div>
                <p className="font-label text-label-sm text-muted-slate">Booking Ref</p>
                <p className="font-label text-label-lg text-deep-slate tabular-nums">{booking.ref}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-muted-slate">Check-in</p>
                <p className="font-label text-label-lg text-deep-slate">{booking.checkIn}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-muted-slate">Check-out</p>
                <p className="font-label text-label-lg text-deep-slate">{booking.checkOut}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg pt-sm">
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">Property / Package</p>
                <p className="font-title text-title-md text-deep-slate">{booking.title}</p>
                <p className="font-body text-body-md text-muted-slate">{booking.dates}</p>
              </div>
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">Room / Tier &amp; Meal Plan</p>
                <p className="font-title text-title-md text-deep-slate">{booking.subtitle}</p>
                <p className="font-body text-body-md text-on-emerald-tint">Confirmed Rate • All Taxes Included</p>
              </div>
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">Guest Names</p>
                <p className="font-body text-body-md text-deep-slate">{booking.guestsList}</p>
              </div>
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">Special Requests</p>
                <p className="font-body text-body-md text-deep-slate">{booking.specialRequests}</p>
              </div>
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">24/7 Emergency Support</p>
                <p className="font-body text-body-md text-deep-ocean-teal tabular-nums">
                  +66 0803002866 • concierge@vacayymode.com
                </p>
              </div>
              <div className="flex flex-col gap-xs">
                <p className="font-label text-label-sm text-muted-slate">Cancellation Policy</p>
                <p className="font-body text-body-md text-muted-slate">{booking.cancellationPolicy}</p>
              </div>
            </div>
          </section>

          {/* SECTION B — OFFICIAL TAX INVOICE */}
          <section className="pt-xl border-t border-ice-border flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <h2 className="font-headline text-headline-sm text-deep-ocean-teal">Section B — Official Tax Invoice</h2>
              <p className="font-label text-label-md text-muted-slate tabular-nums">
                Invoice #: INV-{booking.ref}
              </p>
            </div>

            <div className="p-md rounded-sm bg-canvas border border-ice-border flex flex-wrap items-center justify-between gap-md">
              <div>
                <p className="font-label text-label-sm text-muted-slate">Billing Entity / B2B Trade License</p>
                <p className="font-body text-body-md text-deep-slate">{booking.billingEntity}</p>
              </div>
              <div>
                <p className="font-label text-label-sm text-muted-slate">Payment Method &amp; Transaction ID</p>
                <p className="font-body text-body-md text-deep-slate tabular-nums">
                  {booking.paymentMethod} • {booking.transactionId}
                </p>
              </div>
            </div>

            <div className="border border-ice-border rounded-sm overflow-hidden">
              <div className="grid grid-cols-12 bg-canvas px-md py-sm border-b border-ice-border">
                <span className="col-span-8 font-label text-label-md text-deep-slate">Description</span>
                <span className="col-span-4 font-label text-label-md text-deep-slate text-right">Amount (THB)</span>
              </div>
              <div className="grid grid-cols-12 px-md py-sm border-b border-ice-border">
                <span className="col-span-8 font-body text-body-md text-deep-slate">
                  {booking.title} — {booking.subtitle}
                </span>
                <span className="col-span-4 font-body text-body-md text-deep-slate text-right tabular-nums">
                  {booking.baseFareThb.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="grid grid-cols-12 px-md py-sm border-b border-ice-border">
                <span className="col-span-8 font-body text-body-md text-muted-slate">
                  Thailand VAT (7%) &amp; Hotel Service Charge
                </span>
                <span className="col-span-4 font-body text-body-md text-deep-slate text-right tabular-nums">
                  {booking.taxesThb.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
              {booking.loyaltyDiscountThb > 0 && (
                <div className="grid grid-cols-12 px-md py-sm border-b border-ice-border text-on-emerald-tint">
                  <span className="col-span-8 font-body text-body-md">Loyalty Points Redeemed (1,500 pts)</span>
                  <span className="col-span-4 font-body text-body-md text-right tabular-nums">
                    -{booking.loyaltyDiscountThb.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between gap-md px-md py-md bg-surface-tint/40">
                <span className="font-title text-title-md text-deep-slate">Total Paid (THB)</span>
                <span className="font-headline text-title-lg text-deep-slate text-right tabular-nums">
                  THB {booking.totalThb.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
