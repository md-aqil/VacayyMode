"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { CheckoutSkeleton, StateModal, StatePanel } from "@/components/ui";

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { checkoutDraft, formatPrice, addBooking, user } = useStorefront();

  const previewState = searchParams.get("state");

  const [secondsLeft, setSecondsLeft] = useState(previewState === "expired" ? 0 : 18 * 60 + 40);
  const [rateUpdateDismissed, setRateUpdateDismissed] = useState(false);
  const [paymentFailureDismissed, setPaymentFailureDismissed] = useState(false);
  const [leadEmail, setLeadEmail] = useState(user?.email || "thanawat.s@siamhorizon.co.th");
  const [countryCode, setCountryCode] = useState("+66");
  const [leadPhone, setLeadPhone] = useState("81 234 5678");
  const [guestTitle, setGuestTitle] = useState("Mr");
  const [guestFirst, setGuestFirst] = useState("Thanawat");
  const [guestLast, setGuestLast] = useState("Srisai");
  const [sameAsLead, setSameAsLead] = useState(true);
  const [room2Open, setRoom2Open] = useState(false);
  const [guest2Title, setGuest2Title] = useState("Ms");
  const [guest2First, setGuest2First] = useState("Priya");
  const [guest2Last, setGuest2Last] = useState("Srisai");

  const [requests, setRequests] = useState<string[]>(["High Floor", "Honeymoon Setup"]);
  const [notes, setNotes] = useState("");
  const [paymentMode, setPaymentMode] = useState<"card" | "wallet">(
    previewState === "insufficient-credit" ? "wallet" : "card"
  );
  const [useLoyalty, setUseLoyalty] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const toggleReq = (label: string) => {
    setRequests((prev) => (prev.includes(label) ? prev.filter((r) => r !== label) : [...prev, label]));
  };

  const loyaltyDiscountThb = useLoyalty ? 150 : 0;
  const rateDeltaThb = previewState === "rate-changed" && !rateUpdateDismissed ? 850 : 0;
  const totalPayableThb = Math.max(
    0,
    checkoutDraft.baseFareThb + checkoutDraft.taxesThb + rateDeltaThb - loyaltyDiscountThb
  );
  const availableCreditThb = previewState === "insufficient-credit" ? 12000 : 207500;
  const isCreditInsufficient = paymentMode === "wallet" && totalPayableThb > availableCreditThb;
  const postBookingCreditThb = availableCreditThb - totalPayableThb;

  if (previewState === "empty" || !checkoutDraft.title) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm">
          <div className="w-full checkout-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="light" />
            </Link>
            <Link href="/hotels/search" className="font-label text-label-md text-deep-ocean-teal hover:underline">
              Browse Hotels
            </Link>
          </div>
        </header>
        <main className="flex-1 w-full checkout-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="shopping_bag"
            eyebrow="No Active Selection"
            title="Your checkout basket is empty."
            description="Your selected room hold may have cleared or you opened checkout directly. Choose a hotel room or curated holiday package to start a guaranteed 20-minute rate hold."
            tone="teal"
            primaryAction={{ label: "Search Thailand Hotels", href: "/hotels/search", icon: "hotel" }}
            secondaryAction={{ label: "Browse Packages", href: "/packages", icon: "luggage" }}
          />
        </main>
      </div>
    );
  }

  if (previewState === "confirming") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm">
          <div className="w-full checkout-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="light" />
            </Link>
            <span className="px-md py-xs rounded-full bg-amber-tint text-on-amber-tint font-label text-label-sm">
              Awaiting Supplier Confirmation
            </span>
          </div>
        </header>
        <main className="flex-1 w-full checkout-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="hourglass_top"
            eyebrow="Step 3 • Finalizing With Hotel"
            title="Payment authorized — confirming room allocation."
            description="We are completing instant confirmation with the hotel supplier and generating your unified Voucher & Tax Invoice PDF. Please do not click Back or submit payment twice."
            tone="amber"
            meta={[
              { label: "Property", value: checkoutDraft.title },
              { label: "Total Authorized", value: formatPrice(totalPayableThb) },
              { label: "Booking Status", value: "UNCONFIRMED (Live Sync)" },
            ]}
            primaryAction={{ label: "Check Booking Status", href: "/find-booking", icon: "refresh" }}
            secondaryAction={{ label: "My Bookings", href: "/my-bookings", icon: "confirmation_number" }}
          />
        </main>
      </div>
    );
  }

  if (previewState === "rollback") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm">
          <div className="w-full checkout-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="light" />
            </Link>
            <span className="px-md py-xs rounded-full bg-crimson-tint text-on-crimson-tint font-label text-label-sm">
              Automatic Refund Initiated
            </span>
          </div>
        </header>
        <main className="flex-1 w-full checkout-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="currency_exchange"
            eyebrow="Room Sold Out During Confirmation • Auto-Refund"
            title="Your payment succeeded, but the last room sold out — a full refund has been issued."
            description="No action is needed for your refund: our rollback guard immediately triggered a full Stripe reversal / Agent Wallet credit restore and alerted our Bangkok operations team so we can prioritize an alternative room."
            tone="crimson"
            meta={[
              { label: "Payment Ref", value: "pi_3Qx8THBVacayy91" },
              { label: "Refund Status", value: `Auto-Refund (${formatPrice(totalPayableThb)})` },
              { label: "Ops Alert Ticket", value: "OPS-2026-9042" },
            ]}
            primaryAction={{ label: "Search Alternative Hotels", href: "/hotels/search", icon: "hotel" }}
            secondaryAction={{ label: "Contact 24/7 Ops Desk", href: "/contact-us", icon: "support_agent" }}
          />
        </main>
      </div>
    );
  }

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!termsAccepted) return;

    const suffix = Math.floor(100000 + Math.random() * 899999);
    const ref = `VM-2026-${suffix}`;
    const guestFull = `${guestTitle}. ${guestFirst} ${guestLast}`;
    const guestsCombined = room2Open && guest2First
      ? `${guestFull}, ${guest2Title}. ${guest2First} ${guest2Last}`
      : `${guestFull}, Ms. Priya Srisai`;

    addBooking({
      ref,
      fileNumber: `VM-FILE-2026-${suffix}`,
      type: checkoutDraft.type,
      title: checkoutDraft.title,
      subtitle: checkoutDraft.subtitle,
      dates: checkoutDraft.dates,
      checkIn: checkoutDraft.checkIn,
      checkOut: checkoutDraft.checkOut,
      leadEmail,
      leadGuest: guestFull,
      guestsList: guestsCombined,
      specialRequests: [...requests, notes].filter(Boolean).join(", ") || "Standard Check-in",
      status: "Confirmed",
      baseFareThb: checkoutDraft.baseFareThb,
      taxesThb: checkoutDraft.taxesThb,
      loyaltyDiscountThb,
      totalThb: totalPayableThb,
      paymentMethod: paymentMode === "wallet" ? "Agent Credit Wallet" : "Visa •••• 4242",
      transactionId: paymentMode === "wallet" ? `WLT-${suffix}-TH` : `TXN-${suffix}-TH`,
      billingEntity: user?.agencyName
        ? `${user.agencyName} • ${user.tatLicense || ""}`
        : `${guestFull} (${countryCode} ${leadPhone})`,
      cancellationPolicy: checkoutDraft.cancellationNote,
      image: checkoutDraft.image,
    });

    router.push(`/bookings/${ref}/confirmation`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* MINIMAL SECURE HEADER & 3-STEP HORIZONTAL STEPPER */}
      <header className="sticky top-0 z-40 w-full bg-surface border-b border-ice-border shadow-sm">
        <div className="w-full checkout-container mx-auto py-sm flex flex-wrap items-center justify-between gap-md">
          <Link href="/" className="flex items-center shrink-0">
            <BrandLogo surface="light" />
          </Link>

          <div className="flex flex-wrap items-center gap-sm">
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-amber-tint text-on-amber-tint">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                timer
              </span>
              <span className="font-label text-label-md tabular-nums">
                Session Expires in {formatTimer(secondsLeft)}
              </span>
            </span>
            <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                lock
              </span>
              <span className="font-label text-label-md">256-Bit SSL Encrypted</span>
            </span>
          </div>
        </div>

        <div className="bg-canvas border-t border-ice-border">
          <div className="w-full checkout-container mx-auto py-sm flex flex-wrap items-center justify-center gap-md md:gap-xl">
            <div className="flex items-center gap-xs text-emerald-green">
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
              <span className="w-6 h-6 rounded-full bg-deep-ocean-teal text-on-primary flex items-center justify-center font-label text-label-sm">
                2
              </span>
              <span className="font-label text-label-md text-deep-ocean-teal">2. Guest &amp; Payment Details</span>
            </div>
            <span className="hidden sm:inline text-muted-slate" aria-hidden="true">
              →
            </span>
            <div className="flex items-center gap-xs text-muted-slate">
              <span className="w-6 h-6 rounded-full bg-surface border border-ice-border text-muted-slate flex items-center justify-center font-label text-label-sm">
                3
              </span>
              <span className="font-label text-label-md text-muted-slate">3. Instant Voucher &amp; Invoice</span>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CHECKOUT WORKSPACE (1280px) */}
      <form
        onSubmit={handleConfirmBooking}
        className="flex-1 w-full checkout-container mx-auto py-xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-start"
      >
        {/* LEFT COLUMN (65% -> 8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-lg">
          {/* Compact Booking Summary Banner */}
          <section className="bg-surface rounded-md border border-ice-border p-md flex flex-col sm:flex-row items-start sm:items-center gap-md">
            <img
              src={checkoutDraft.image}
              alt={checkoutDraft.title}
              className="w-full sm:w-28 h-24 object-cover rounded-sm shrink-0"
            />
            <div className="flex-1 flex flex-col gap-xs">
              <div className="flex flex-wrap items-center justify-between gap-xs">
                <h1 className="font-title text-title-lg text-deep-slate">{checkoutDraft.title}</h1>
                <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                  <span className="font-label text-label-sm">{checkoutDraft.cancellationNote}</span>
                </span>
              </div>
              <p className="font-body text-body-md text-muted-slate">{checkoutDraft.subtitle}</p>
              <p className="font-body text-body-sm text-deep-ocean-teal">
                {checkoutDraft.dates} • {checkoutDraft.guestsSummary}
              </p>
            </div>
          </section>

          {/* Lead Contact Details Card */}
          <section className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
            <div>
              <h2 className="font-title text-title-lg text-deep-slate">Lead Contact Details</h2>
              <p className="font-body text-body-sm text-muted-slate">
                Your instant voucher and official tax invoice will be sent here.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
              <div className="flex flex-col gap-xs">
                <label htmlFor="lead-email" className="font-label text-label-md text-deep-slate">
                  Email Address *
                </label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  value={leadEmail}
                  onChange={(e) => setLeadEmail(e.target.value)}
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="lead-phone" className="font-label text-label-md text-deep-slate">
                  Mobile Number *
                </label>
                <div className="flex gap-xs">
                  <select
                    aria-label="Country code"
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="w-28 rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-sm focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                  >
                    <option value="+66">+66 TH</option>
                    <option value="+1">+1 US</option>
                    <option value="+44">+44 UK</option>
                    <option value="+65">+65 SG</option>
                    <option value="+61">+61 AU</option>
                  </select>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    value={leadPhone}
                    onChange={(e) => setLeadPhone(e.target.value)}
                    className="flex-1 rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Per-Room Traveler Details Cards */}
          <section className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
            <div className="flex flex-wrap items-center justify-between gap-sm">
              <div>
                <h2 className="font-title text-title-lg text-deep-slate">Traveler Details — Room 1</h2>
                <p className="font-body text-body-sm text-muted-slate">
                  Must match passport or government ID at check-in.
                </p>
              </div>
              <label className="inline-flex items-center gap-xs cursor-pointer">
                <input
                  type="checkbox"
                  checked={sameAsLead}
                  onChange={(e) => setSameAsLead(e.target.checked)}
                  className="rounded-sm border-ice-border text-deep-ocean-teal focus:ring-deep-ocean-teal"
                />
                <span className="font-label text-label-md text-deep-ocean-teal">Same as Lead Contact</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-md">
              <div className="sm:col-span-3 flex flex-col gap-xs">
                <label htmlFor="guest-title" className="font-label text-label-md text-deep-slate">
                  Title
                </label>
                <select
                  id="guest-title"
                  value={guestTitle}
                  onChange={(e) => setGuestTitle(e.target.value)}
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                >
                  <option value="Mr">Mr</option>
                  <option value="Ms">Ms</option>
                  <option value="Mrs">Mrs</option>
                </select>
              </div>
              <div className="sm:col-span-4 flex flex-col gap-xs">
                <label htmlFor="guest-first" className="font-label text-label-md text-deep-slate">
                  First Name *
                </label>
                <input
                  id="guest-first"
                  type="text"
                  required
                  value={guestFirst}
                  onChange={(e) => setGuestFirst(e.target.value)}
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                />
              </div>
              <div className="sm:col-span-5 flex flex-col gap-xs">
                <label htmlFor="guest-last" className="font-label text-label-md text-deep-slate">
                  Last Name *
                </label>
                <input
                  id="guest-last"
                  type="text"
                  required
                  value={guestLast}
                  onChange={(e) => setGuestLast(e.target.value)}
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
                />
              </div>
            </div>

            <div className="pt-sm border-t border-ice-border flex items-center justify-between">
              <span className="font-body text-body-sm text-muted-slate">Need to add a second room to this booking?</span>
              <button
                type="button"
                onClick={() => setRoom2Open((prev) => !prev)}
                className="text-deep-ocean-teal hover:underline"
              >
                <span className="font-label text-label-md">
                  {room2Open ? "− Hide Room 2 Guest" : "+ Add Room 2 Guest"}
                </span>
              </button>
            </div>

            {room2Open && (
              <div className="pt-md border-t border-ice-border grid grid-cols-1 sm:grid-cols-12 gap-md">
                <div className="sm:col-span-12">
                  <h3 className="font-title text-title-md text-deep-slate">Room 2 Lead Guest</h3>
                </div>
                <div className="sm:col-span-3 flex flex-col gap-xs">
                  <label htmlFor="guest2-title" className="font-label text-label-md text-deep-slate">
                    Title
                  </label>
                  <select
                    id="guest2-title"
                    value={guest2Title}
                    onChange={(e) => setGuest2Title(e.target.value)}
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  >
                    <option value="Ms">Ms</option>
                    <option value="Mr">Mr</option>
                    <option value="Mrs">Mrs</option>
                  </select>
                </div>
                <div className="sm:col-span-4 flex flex-col gap-xs">
                  <label htmlFor="guest2-first" className="font-label text-label-md text-deep-slate">
                    First Name *
                  </label>
                  <input
                    id="guest2-first"
                    type="text"
                    value={guest2First}
                    onChange={(e) => setGuest2First(e.target.value)}
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  />
                </div>
                <div className="sm:col-span-5 flex flex-col gap-xs">
                  <label htmlFor="guest2-last" className="font-label text-label-md text-deep-slate">
                    Last Name *
                  </label>
                  <input
                    id="guest2-last"
                    type="text"
                    value={guest2Last}
                    onChange={(e) => setGuest2Last(e.target.value)}
                    className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                  />
                </div>
              </div>
            )}
          </section>

          {/* Special Requests Card */}
          <section className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
            <div>
              <h2 className="font-title text-title-lg text-deep-slate">Special Requests</h2>
              <p className="font-body text-body-sm text-muted-slate">
                Subject to availability at check-in; we forward all notes directly to the resort.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-sm">
              {["Early Check-in", "High Floor", "Honeymoon Setup", "Airport Transfer"].map((req) => (
                <label
                  key={req}
                  className="flex items-center gap-xs p-sm rounded-sm border border-ice-border bg-canvas cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={requests.includes(req)}
                    onChange={() => toggleReq(req)}
                    className="rounded-sm border-ice-border text-deep-ocean-teal focus:ring-deep-ocean-teal"
                  />
                  <span className="font-label text-label-md text-deep-slate">{req}</span>
                </label>
              ))}
            </div>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Add flight arrival time or dietary notes..."
              className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
            />
          </section>

          {/* CheckRate Price Update Banner */}
          {previewState === "rate-changed" && !rateUpdateDismissed && (
            <section className="bg-amber-tint/70 border border-warm-amber rounded-md p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md">
              <div className="flex items-start gap-md">
                <span className="material-symbols-outlined text-on-amber-tint text-[28px] shrink-0" aria-hidden="true">
                  price_change
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-amber-tint">
                    Live CheckRate Update
                  </span>
                  <h2 className="font-title text-title-md text-deep-slate">
                    Supplier room rate updated by +{formatPrice(850)} before payment
                  </h2>
                  <p className="font-body text-body-sm text-deep-slate/85">
                    Previous total:{" "}
                    <span className="line-through tabular-nums">
                      {formatPrice(checkoutDraft.baseFareThb + checkoutDraft.taxesThb)}
                    </span>{" "}
                    → Updated CheckRate:{" "}
                    <strong className="tabular-nums">
                      {formatPrice(checkoutDraft.baseFareThb + checkoutDraft.taxesThb + 850)}
                    </strong>{" "}
                    ({checkoutDraft.cancellationNote})
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-xs shrink-0">
                <button
                  type="button"
                  onClick={() => setRateUpdateDismissed(true)}
                  className="px-md py-xs rounded-full bg-deep-ocean-teal text-white font-label text-label-md"
                >
                  Accept Updated Rate
                </button>
                <Link
                  href="/hotels/search"
                  className="px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate font-label text-label-md"
                >
                  Choose Another Room
                </Link>
              </div>
            </section>
          )}

          {/* Stripe Card Declined / Payment Error Banner */}
          {previewState === "payment-failed" && !paymentFailureDismissed && (
            <section
              role="alert"
              className="bg-crimson-tint border border-crimson/35 rounded-md p-lg flex flex-col sm:flex-row sm:items-center justify-between gap-md"
            >
              <div className="flex items-start gap-md">
                <span className="material-symbols-outlined text-on-crimson-tint text-[28px] shrink-0" aria-hidden="true">
                  credit_card_off
                </span>
                <div className="flex flex-col gap-xs">
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-crimson-tint">
                    Payment Authorization Declined
                  </span>
                  <h2 className="font-title text-title-md text-on-crimson-tint">
                    Your card could not be charged (3DS cancelled or insufficient funds).
                  </h2>
                  <p className="font-body text-body-sm text-on-crimson-tint/90">
                    Your entered traveler details and room hold remain intact. Enter another card below or pay using your
                    B2B Agent Credit Wallet.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPaymentFailureDismissed(true)}
                className="px-md py-xs rounded-full bg-surface border border-crimson/30 text-on-crimson-tint font-label text-label-md shrink-0"
              >
                Dismiss Notice
              </button>
            </section>
          )}

          {/* Payment Method Selector Card */}
          <section className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-md">
            <h2 className="font-title text-title-lg text-deep-slate">Payment Method</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
              <button
                type="button"
                onClick={() => setPaymentMode("card")}
                className={
                  paymentMode === "card"
                    ? "flex items-center justify-between p-md rounded-sm border-2 border-deep-ocean-teal bg-surface-tint/40 text-left"
                    : "flex items-center justify-between p-md rounded-sm border border-ice-border bg-surface text-left"
                }
              >
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-deep-ocean-teal" aria-hidden="true">
                    credit_card
                  </span>
                  <span className="font-label text-label-lg text-deep-slate">Pay with Card (Stripe)</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMode("wallet")}
                className={
                  paymentMode === "wallet"
                    ? "flex items-center justify-between p-md rounded-sm border-2 border-deep-ocean-teal bg-surface-tint/40 text-left"
                    : "flex items-center justify-between p-md rounded-sm border border-ice-border bg-surface text-left"
                }
              >
                <div className="flex items-center gap-sm">
                  <span className="material-symbols-outlined text-deep-ocean-teal" aria-hidden="true">
                    account_balance_wallet
                  </span>
                  <span className="font-label text-label-lg text-deep-slate">Agent Credit Wallet</span>
                </div>
                <span className="px-sm py-xs rounded-full bg-surface-tint text-on-surface-tint">
                  <span className="font-label text-label-sm">B2B Agent Wallet</span>
                </span>
              </button>
            </div>

            {paymentMode === "card" ? (
              <div className="p-md rounded-sm bg-canvas border border-ice-border flex flex-col gap-md">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-md text-muted-slate">Accepted Cards</span>
                  <div className="flex items-center gap-xs">
                    <span className="px-sm py-xs rounded-sm bg-surface border border-ice-border font-label text-label-sm text-deep-slate">
                      VISA
                    </span>
                    <span className="px-sm py-xs rounded-sm bg-surface border border-ice-border font-label text-label-sm text-deep-slate">
                      MASTERCARD
                    </span>
                    <span className="px-sm py-xs rounded-sm bg-surface border border-ice-border font-label text-label-sm text-deep-slate">
                      AMEX
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-xs">
                  <label htmlFor="card-num" className="font-label text-label-md text-deep-slate">
                    Card Number
                  </label>
                  <input
                    id="card-num"
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                  />
                </div>
                <div className="grid grid-cols-3 gap-sm">
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="card-exp" className="font-label text-label-md text-deep-slate">
                      Expiry
                    </label>
                    <input
                      id="card-exp"
                      type="text"
                      defaultValue="09 / 29"
                      className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="card-cvc" className="font-label text-label-md text-deep-slate">
                      CVC
                    </label>
                    <input
                      id="card-cvc"
                      type="text"
                      defaultValue="842"
                      className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="card-country" className="font-label text-label-md text-deep-slate">
                      Billing Country
                    </label>
                    <select
                      id="card-country"
                      className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-sm"
                    >
                      <option>Thailand</option>
                      <option>Singapore</option>
                      <option>United Kingdom</option>
                      <option>United States</option>
                    </select>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-md rounded-sm bg-canvas border border-ice-border flex flex-col gap-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-muted-slate">Credit Limit</span>
                  <span className="font-headline text-label-lg text-deep-slate tabular-nums">
                    {formatPrice(250000)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-muted-slate">Current Used Balance</span>
                  <span className="font-headline text-label-lg text-deep-slate tabular-nums">
                    {formatPrice(250000 - availableCreditThb)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-muted-slate">Available Credit</span>
                  <span
                    className={`font-headline text-label-lg tabular-nums ${
                      isCreditInsufficient ? "text-crimson" : "text-emerald-green"
                    }`}
                  >
                    {formatPrice(availableCreditThb)}
                  </span>
                </div>
                <div className="pt-sm mt-xs border-t border-ice-border flex items-center justify-between">
                  <span className="font-label text-label-md text-deep-ocean-teal">Post-Booking Available Credit</span>
                  <span
                    className={`font-headline text-title-md tabular-nums ${
                      isCreditInsufficient ? "text-crimson" : "text-deep-ocean-teal"
                    }`}
                  >
                    {formatPrice(postBookingCreditThb)}
                  </span>
                </div>
                {isCreditInsufficient && (
                  <div className="mt-xs p-md rounded-sm bg-crimson-tint border border-crimson/30 flex flex-col sm:flex-row sm:items-center justify-between gap-sm">
                    <div className="flex items-start gap-xs text-on-crimson-tint">
                      <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                        warning
                      </span>
                      <span className="font-body text-body-sm">
                        Wallet credit is short by{" "}
                        <strong className="tabular-nums">{formatPrice(totalPayableThb - availableCreditThb)}</strong>.
                        Complete this booking immediately with Stripe Card or request a credit top-up.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPaymentMode("card")}
                      className="px-md py-xs rounded-full bg-deep-ocean-teal text-white font-label text-label-sm shrink-0"
                    >
                      Switch to Stripe Card
                    </button>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Terms & Final CTA */}
          <div className="flex flex-col gap-md">
            <label className="flex items-start gap-sm cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-xs rounded-sm border-ice-border text-deep-ocean-teal focus:ring-deep-ocean-teal"
              />
              <span className="font-body text-body-sm text-muted-slate">
                I accept the VacayyMode{" "}
                <Link href="/terms-and-conditions" className="text-deep-ocean-teal underline">
                  Terms &amp; Conditions
                </Link>{" "}
                and the property’s cancellation policy ({checkoutDraft.cancellationNote}).
              </span>
            </label>

            <button
              type="submit"
              disabled={!termsAccepted || isCreditInsufficient || secondsLeft <= 0}
              className="w-full inline-flex items-center justify-center gap-sm px-xl py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change shadow-ocean disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-label text-label-lg">
                {isCreditInsufficient ? "Insufficient Agent Credit — Switch to Card" : "Pay & Confirm Booking"}
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT STICKY PRICE BREAKUP SIDEBAR */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 bg-surface rounded-md border border-ice-border shadow-ocean p-lg flex flex-col gap-md">
          <div className="pb-md border-b border-ice-border">
            <h2 className="font-title text-title-lg text-deep-slate">Price Summary</h2>
            <p className="font-body text-body-sm text-muted-slate">
              {checkoutDraft.title} • {checkoutDraft.guestsSummary}
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-muted-slate">Base Fare</span>
              <span className="font-body text-body-md text-deep-slate tabular-nums">
                {formatPrice(checkoutDraft.baseFareThb)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-muted-slate">Taxes &amp; Service Fees</span>
              <span className="font-body text-body-md text-deep-slate tabular-nums">
                {formatPrice(checkoutDraft.taxesThb)}
              </span>
            </div>

            <div className="p-sm rounded-sm bg-surface-tint/50 border border-ice-border flex items-center justify-between gap-sm">
              <label htmlFor="loyalty-toggle" className="flex items-center gap-xs cursor-pointer">
                <input
                  id="loyalty-toggle"
                  type="checkbox"
                  checked={useLoyalty}
                  onChange={(e) => setUseLoyalty(e.target.checked)}
                  className="rounded-sm border-ice-border text-deep-ocean-teal focus:ring-deep-ocean-teal"
                />
                <span className="font-label text-label-md text-deep-slate">
                  Use 1,500 pts (-{formatPrice(150)})
                </span>
              </label>
            </div>

            {useLoyalty && (
              <div className="flex items-center justify-between text-emerald-green">
                <span className="font-body text-body-md">Loyalty Points Discount</span>
                <span className="font-label text-label-md tabular-nums">-{formatPrice(150)}</span>
              </div>
            )}
          </div>

          <div className="pt-md border-t border-ice-border flex flex-col gap-xs">
            <div className="flex items-baseline justify-between">
              <span className="font-title text-title-md text-deep-slate">Total Payable</span>
              <span className="font-headline text-headline-md text-deep-slate tabular-nums">
                {formatPrice(totalPayableThb)}
              </span>
            </div>
            <p className="font-body text-body-sm text-muted-slate">
              Settled in THB • Includes all local VAT &amp; hotel charges
            </p>
          </div>

          <div className="p-sm rounded-sm bg-emerald-tint/60 text-on-emerald-tint flex items-center gap-xs">
            <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
              bolt
            </span>
            <span className="font-label text-label-md">Instant Confirmation &amp; Voucher</span>
          </div>
        </aside>
      </form>
      {/* CHECKOUT SESSION EXPIRED LOCKOUT */}
      <StateModal open={secondsLeft <= 0}>
        <div className="text-center flex flex-col items-center gap-md">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-tint text-on-amber-tint">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              timer_off
            </span>
          </span>
          <h2 className="font-headline text-headline-sm text-deep-slate">Checkout Session Expired</h2>
          <p className="font-body text-body-md text-muted-slate">
            Your 20-minute room allocation hold has timed out. Re-run CheckRate to verify live availability and pricing
            before submitting payment.
          </p>
          <div className="w-full flex flex-col sm:flex-row gap-sm pt-xs">
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(18 * 60 + 40);
                if (previewState === "expired") router.replace("/checkout");
              }}
              className="flex-1 px-lg py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white font-label text-label-md"
            >
              Refresh Live Rate Hold
            </button>
            <Link
              href="/hotels/search"
              className="flex-1 px-lg py-sm rounded-full border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint font-label text-label-md text-center"
            >
              Back to Search
            </Link>
          </div>
        </div>
      </StateModal>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<CheckoutSkeleton />}>
      <CheckoutContent />
    </Suspense>
  );
}
