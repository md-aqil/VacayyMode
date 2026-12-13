"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { HERO_IMAGES } from "@/lib/mock-data";

export default function FindBookingPage() {
  const { bookings, formatPrice } = useStorefront();
  const [bookingRef, setBookingRef] = useState("VM-2026-849201");
  const [leadEmail, setLeadEmail] = useState("thanawat.s@siamhorizon.co.th");
  const [bookingDate, setBookingDate] = useState("2026-01-14");
  const [submitted, setSubmitted] = useState(true);

  const matched =
    bookings.find(
      (b) =>
        b.ref.toLowerCase() === bookingRef.trim().toLowerCase() &&
        b.leadEmail.toLowerCase() === leadEmail.trim().toLowerCase()
    ) ||
    bookings.find((b) => b.ref.toLowerCase() === bookingRef.trim().toLowerCase()) ||
    null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      <main className="relative flex-1 flex items-center justify-center px-6 sm:px-10 lg:px-16 py-2xl overflow-hidden">
        <img
          src={HERO_IMAGES.homeHero}
          alt="Thailand Andaman lagoon backdrop"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-midnight-lagoon/70" />

        <div className="relative z-10 w-full max-w-2xl flex flex-col gap-lg">
          <div className="frosted-card rounded-lg border border-ice-border shadow-ocean p-xl flex flex-col gap-lg">
            <div className="flex flex-col gap-xs text-center">
              <span className="font-label text-label-sm uppercase tracking-widest text-deep-ocean-teal">
                INSTANT TRIP LOOKUP
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-slate text-balance">
                Find Your <span className="font-display italic text-sunset-coral-hover">Booking.</span>
              </h1>
              <p className="font-body text-body-md text-muted-slate text-pretty">
                Retrieve your live itinerary, hotel voucher, and official tax invoice without signing in.
              </p>
            </div>

            <form onSubmit={handleLookup} className="flex flex-col gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="booking-ref" className="font-label text-label-md text-deep-slate">
                  Booking Reference *
                </label>
                <input
                  id="booking-ref"
                  type="text"
                  required
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g., VM-2026-XXXXXX"
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div className="flex flex-col gap-xs">
                  <label htmlFor="lead-email" className="font-label text-label-md text-deep-slate">
                    Lead Email *
                  </label>
                  <input
                    id="lead-email"
                    type="email"
                    required
                    value={leadEmail}
                    onChange={(e) => setLeadEmail(e.target.value)}
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  />
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="booking-date" className="font-label text-label-md text-deep-slate">
                    Check-in Date (Optional)
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  search
                </span>
                <span className="font-label text-label-lg">Retrieve Booking &amp; Voucher</span>
              </button>
            </form>

            {submitted && (
              <div className="pt-lg border-t border-ice-border flex flex-col gap-md">
                {matched ? (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-sm">
                      <div className="flex items-center gap-sm">
                        <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                          <span className="font-label text-label-sm">{matched.status}</span>
                        </span>
                        <span className="font-label text-label-md text-deep-slate tabular-nums">{matched.ref}</span>
                      </div>
                      <span className="font-headline text-title-md text-deep-slate tabular-nums">
                        {formatPrice(matched.totalThb)}
                      </span>
                    </div>

                    <div className="p-md rounded-sm bg-canvas border border-ice-border flex flex-col sm:flex-row sm:items-center justify-between gap-md">
                      <div>
                        <h2 className="font-title text-title-md text-deep-slate">{matched.title}</h2>
                        <p className="font-body text-body-sm text-muted-slate">
                          {matched.dates} • {matched.subtitle}
                        </p>
                      </div>
                      <Link
                        href={`/bookings/${matched.ref}/confirmation`}
                        className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon shrink-0"
                      >
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          receipt_long
                        </span>
                        <span className="font-label text-label-md">View Voucher &amp; Invoice</span>
                      </Link>
                    </div>
                  </>
                ) : (
                  <p className="font-body text-body-md text-crimson text-center">
                    No booking found matching reference <strong>{bookingRef}</strong>. Try{" "}
                    <span className="font-label">VM-2026-849201</span>.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
