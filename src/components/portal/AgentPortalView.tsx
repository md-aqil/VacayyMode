"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { StatePanel } from "@/components/ui";
import { HERO_IMAGES } from "@/lib/mock-data";

const STATEMENT_LEDGER: Record<
  string,
  { date: string; ref: string; debit?: number; credit?: number; balance: number }[]
> = {
  "December 2026": [
    { date: "13 Dec 2026", ref: "VM-2026-849201 • Avani+ Riverside", debit: 24100, balance: 207500 },
    { date: "05 Dec 2026", ref: "Wallet Top-Up (SCB Wire)", credit: 100000, balance: 231600 },
    { date: "02 Dec 2026", ref: "VM-2026-811402 • Amari Phuket", debit: 18400, balance: 131600 },
  ],
  "November 2026": [
    { date: "22 Nov 2026", ref: "VM-2026-790120 • Mandarin Oriental", debit: 50000, balance: 150000 },
  ],
  "October 2026": [],
};

function AgentPortalContent({
  initialSection = "statements",
}: {
  initialSection?: "statements" | "manual";
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { formatPrice, addBooking, user, loginAs, logout } = useStorefront();

  const statusOverride = searchParams.get("status");
  const initialMonth = searchParams.get("month") || "December 2026";
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);
  const [bookingType, setBookingType] = useState<"hotel" | "package">("hotel");
  const [guestName, setGuestName] = useState("Ms. Elena Rostova");
  const [stayDates, setStayDates] = useState("20 Jan – 25 Jan 2026 (5 Nights)");
  const [netCost, setNetCost] = useState(28000);
  const [markup, setMarkup] = useState(3500);

  const totalClientFare = (Number(netCost) || 0) + (Number(markup) || 0);
  const ledgerRows = STATEMENT_LEDGER[selectedMonth] || [];
  const availableCreditThb = 207500;
  const exceedsCredit = totalClientFare > availableCreditThb;

  const effectiveGuard =
    statusOverride || (user && user.role === "B2C_CUSTOMER" ? "forbidden" : null);

  if (effectiveGuard === "unauthenticated") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-deep-ocean-teal text-on-primary shadow-md">
          <div className="w-full portal-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="dark" size="md" />
            </Link>
            <Link href="/login" className="font-label text-label-md text-white hover:underline">
              Agency Sign In
            </Link>
          </div>
        </header>
        <main className="flex-1 w-full portal-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="business_center"
            eyebrow="B2B Portal • Authentication Required"
            title="Sign in with your verified Travel Agency credentials."
            description="Credit wallet statements, contracted net rates, and manual offline booking creation require an authenticated B2B Partner session."
            tone="teal"
            primaryAction={{ label: "Agency Sign In", href: "/login", icon: "login" }}
            secondaryAction={{ label: "Become a B2B Partner", href: "/become-a-partner", icon: "handshake" }}
          >
            <div className="pt-sm">
              <button
                type="button"
                onClick={() => {
                  loginAs("B2B_AGENT");
                  router.replace("/agent/statements");
                }}
                className="font-label text-label-md text-deep-ocean-teal hover:underline"
              >
                Preview Verified B2B Partner Demo →
              </button>
            </div>
          </StatePanel>
        </main>
      </div>
    );
  }

  if (effectiveGuard === "forbidden") {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-deep-ocean-teal text-on-primary shadow-md">
          <div className="w-full portal-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="dark" size="md" />
            </Link>
            <Link href="/my-bookings" className="font-label text-label-md text-white hover:underline">
              My Bookings
            </Link>
          </div>
        </header>
        <main className="flex-1 w-full portal-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="gpp_maybe"
            eyebrow="Error 403 • Partner Role Required"
            title="This portal is restricted to verified B2B Travel Agents."
            description="You are currently browsing with a B2C Traveler profile. Agency statements and manual contract booking tools require a verified travel agency license."
            tone="crimson"
            primaryAction={{ label: "Go to My Bookings", href: "/my-bookings", icon: "confirmation_number" }}
            secondaryAction={{ label: "Apply as B2B Agency", href: "/become-a-partner", icon: "handshake" }}
          />
        </main>
      </div>
    );
  }

  if (effectiveGuard === "pending" || effectiveGuard === "suspended") {
    const isPending = effectiveGuard === "pending";
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <header className="sticky top-0 z-40 w-full bg-deep-ocean-teal text-on-primary shadow-md">
          <div className="w-full portal-container mx-auto py-sm flex items-center justify-between gap-md">
            <Link href="/" className="flex items-center shrink-0">
              <BrandLogo surface="dark" size="md" />
            </Link>
            <span
              className={`px-md py-xs rounded-full font-label text-label-sm ${
                isPending ? "bg-amber-tint text-on-amber-tint" : "bg-crimson-tint text-on-crimson-tint"
              }`}
            >
              {isPending ? "TAT Verification Pending" : "Account & Credit Suspended"}
            </span>
          </div>
        </header>
        <main className="flex-1 w-full portal-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon={isPending ? "pending_actions" : "credit_score"}
            eyebrow={isPending ? "Partner Onboarding In Review" : "Agency Credit Frozen"}
            title={
              isPending
                ? "Your B2B agency application is awaiting admin verification."
                : "Your B2B Agent Credit Wallet has been temporarily suspended."
            }
            description={
              isPending
                ? "Our Bangkok onboarding team is reviewing your TAT license and company registration (typically under 24 hours). You may still search and book public rates using Stripe Card."
                : "Credit Wallet checkout and manual offline contract issuance are paused pending statement settlement. Please contact VacayyMode Finance or continue booking via Stripe Card."
            }
            tone={isPending ? "amber" : "crimson"}
            meta={[
              { label: "Agency", value: "Siam Horizon Travels Co., Ltd." },
              { label: "TAT License", value: "TAT #11/09482" },
              { label: "Partner Desk", value: "+66 0803002866" },
            ]}
            primaryAction={{ label: "Search Hotels (Stripe Card)", href: "/hotels/search", icon: "hotel" }}
            secondaryAction={{ label: "Contact Partner Support", href: "/contact-us", icon: "support_agent" }}
          />
        </main>
      </div>
    );
  }

  const handleExportCsv = () => {
    const csv = [
      "Date,Reference,Debit,Credit,Running Balance",
      "13 Dec 2026,VM-2026-849201 Avani+ Riverside,24100,,207500",
      "05 Dec 2026,Wallet Top-Up (SCB Wire),,100000,231600",
      "02 Dec 2026,VM-2026-811402 Amari Phuket,18400,,131600",
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vacayymode-statement-${selectedMonth.replace(" ", "-").toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateManualBooking = (e: React.FormEvent) => {
    e.preventDefault();
    const suffix = Math.floor(100000 + Math.random() * 899999);
    const ref = `VM-2026-${suffix}`;
    const taxes = Math.round(totalClientFare * 0.11);
    const baseFare = totalClientFare - taxes;
    addBooking({
      ref,
      fileNumber: `VM-FILE-2026-${suffix}`,
      type: bookingType === "package" ? "PACKAGE" : "HOTEL",
      title: bookingType === "package" ? "Contracted Thailand Holiday Package" : "Contracted Partner Hotel Stay",
      subtitle: "B2B Manual Offline Contract Rate",
      dates: stayDates,
      checkIn: "20 Jan 2026 (14:00)",
      checkOut: "25 Jan 2026 (12:00)",
      leadEmail: "operations@siamhorizon.co.th",
      leadGuest: guestName,
      guestsList: guestName,
      specialRequests: "B2B Agency VIP Handling",
      status: "Confirmed",
      baseFareThb: baseFare,
      taxesThb: taxes,
      loyaltyDiscountThb: 0,
      totalThb: totalClientFare,
      paymentMethod: "Agent Credit Wallet (Manual)",
      transactionId: `MNL-${suffix}-TH`,
      billingEntity: "Siam Horizon Travels Co., Ltd. • TAT License #11/09482",
      cancellationPolicy: "As per contracted B2B supplier agreement.",
      image: HERO_IMAGES.phuketPostcard,
    });
    router.push(`/bookings/${ref}/confirmation`);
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
            <span className="hidden sm:inline-flex items-center gap-xs px-md py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-sm">Verified B2B Partner</span>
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
              className="py-md border-b-2 border-transparent text-muted-slate hover:text-deep-ocean-teal"
            >
              <span className="font-label text-label-lg">← Customer Portal</span>
            </Link>
            <Link
              href="/agent/statements"
              className={
                initialSection === "statements"
                  ? "py-md border-b-2 border-deep-ocean-teal text-deep-ocean-teal"
                  : "py-md border-b-2 border-transparent text-muted-slate hover:text-deep-slate"
              }
            >
              <span className="font-label text-label-lg">Agent Statements</span>
            </Link>
            <Link
              href="/agent/manual-booking"
              className={
                initialSection === "manual"
                  ? "py-md border-b-2 border-deep-ocean-teal text-deep-ocean-teal"
                  : "py-md border-b-2 border-transparent text-muted-slate hover:text-deep-slate"
              }
            >
              <span className="font-label text-label-lg">Manual Booking</span>
            </Link>
          </div>
        </nav>
      </header>

      <main className="flex-1 w-full portal-container mx-auto py-xl flex flex-col gap-2xl">
        {/* SECTION 1: /agent/statements */}
        <section className={`flex flex-col gap-lg ${initialSection === "manual" ? "order-2" : "order-1"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg">
            <div className="lg:col-span-5 bg-surface rounded-md border border-ice-border p-lg flex flex-col justify-between gap-md">
              <div className="flex items-start justify-between gap-sm">
                <div>
                  <p className="font-label text-label-sm text-muted-slate">AGENCY PROFILE</p>
                  <h1 className="font-headline text-headline-sm text-deep-slate">
                    Siam Horizon Travels Co., Ltd.
                  </h1>
                </div>
                <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                  <span className="font-label text-label-sm">Verified</span>
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-sm">
                <span className="px-md py-xs rounded-full bg-surface-tint text-on-surface-tint">
                  <span className="font-label text-label-md">TAT License #11/09482</span>
                </span>
                <span className="font-body text-body-sm text-muted-slate">Bangkok, Thailand</span>
              </div>
            </div>

            <div className="lg:col-span-7 bg-surface rounded-md border border-ice-border p-lg flex flex-col justify-between gap-md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-md">
                <div>
                  <p className="font-body text-body-sm text-muted-slate">Credit Limit</p>
                  <p className="font-headline text-title-lg text-deep-slate tabular-nums">
                    {formatPrice(250000)}
                  </p>
                </div>
                <div>
                  <p className="font-body text-body-sm text-muted-slate">Used Balance</p>
                  <p className="font-headline text-title-lg text-deep-slate tabular-nums">
                    {formatPrice(42500)}
                  </p>
                </div>
                <div>
                  <p className="font-body text-body-sm text-muted-slate">Available Credit</p>
                  <p className="font-headline text-title-lg text-on-emerald-tint tabular-nums">
                    {formatPrice(207500)}
                  </p>
                </div>
              </div>
              <div className="w-full h-3 rounded-full bg-canvas overflow-hidden border border-ice-border">
                <div className="h-full bg-deep-ocean-teal rounded-full w-1/5" />
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-md border border-ice-border overflow-hidden">
            <div className="p-lg border-b border-ice-border flex flex-wrap items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <h2 className="font-title text-title-lg text-deep-slate">Credit Wallet Statement</h2>
                <select
                  aria-label="Filter month"
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="rounded-full border-ice-border bg-canvas text-deep-slate font-label text-label-md py-xs px-md"
                >
                  <option>December 2026</option>
                  <option>November 2026</option>
                  <option>October 2026</option>
                </select>
              </div>
              <div className="flex items-center gap-sm">
                <button
                  type="button"
                  onClick={handleExportCsv}
                  className="px-md py-xs rounded-full border border-deep-ocean-teal text-deep-ocean-teal"
                >
                  <span className="font-label text-label-md">Export Statement CSV</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                >
                  <span className="font-label text-label-md">Export Statement PDF</span>
                </button>
              </div>
            </div>

            {ledgerRows.length === 0 ? (
              <div className="p-lg">
                <StatePanel
                  icon="receipt_long"
                  eyebrow={`${selectedMonth} Ledger Empty`}
                  title={`No wallet transactions recorded for ${selectedMonth}.`}
                  description="Credit limit top-ups and settled Agent Wallet bookings appear in this ledger once posted."
                  tone="teal"
                  compact
                  primaryAction={{
                    label: "View December 2026",
                    onClick: () => setSelectedMonth("December 2026"),
                    icon: "calendar_month",
                  }}
                />
              </div>
            ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-canvas border-b border-ice-border">
                    <th className="px-lg py-sm font-label text-label-md text-muted-slate">Date</th>
                    <th className="px-lg py-sm font-label text-label-md text-muted-slate">Reference</th>
                    <th className="px-lg py-sm font-label text-label-md text-muted-slate">Debit</th>
                    <th className="px-lg py-sm font-label text-label-md text-muted-slate">Credit</th>
                    <th className="px-lg py-sm font-label text-label-md text-muted-slate text-right">
                      Running Balance
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ice-border">
                  {ledgerRows.map((row) => (
                    <tr key={`${row.date}-${row.ref}`}>
                      <td className="px-lg py-md font-body text-body-md text-deep-slate">{row.date}</td>
                      <td className="px-lg py-md font-body text-body-md text-deep-slate">{row.ref}</td>
                      <td className="px-lg py-md font-body text-body-md text-crimson tabular-nums">
                        {row.debit ? formatPrice(row.debit) : "—"}
                      </td>
                      <td className="px-lg py-md font-body text-body-md text-on-emerald-tint tabular-nums">
                        {row.credit ? formatPrice(row.credit) : "—"}
                      </td>
                      <td className="px-lg py-md font-headline text-label-lg text-deep-slate text-right tabular-nums">
                        {formatPrice(row.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            )}
          </div>
        </section>

        {/* SECTION 2: /agent/manual-booking */}
        <section
          className={`bg-surface rounded-md border border-ice-border p-xl flex flex-col gap-lg ${
            initialSection === "manual" ? "order-1" : "order-2"
          }`}
        >
          <div>
            <h2 className="font-headline text-headline-md text-deep-slate">Manual B2B Booking Creation</h2>
            <p className="font-body text-body-md text-muted-slate">
              Create an instant offline/contracted booking with live net cost, agency markup, and unified voucher generation.
            </p>
          </div>

          <form onSubmit={handleCreateManualBooking} className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <div className="flex flex-col gap-xs">
              <label htmlFor="mb-agency" className="font-label text-label-md text-deep-slate">
                Agency (Pre-Locked)
              </label>
              <input
                id="mb-agency"
                type="text"
                value="Siam Horizon Travels Co., Ltd."
                readOnly
                className="w-full rounded-sm border-ice-border bg-canvas text-muted-slate font-body text-body-md py-sm px-md"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="mb-type" className="font-label text-label-md text-deep-slate">
                Booking Type
              </label>
              <select
                id="mb-type"
                value={bookingType}
                onChange={(e) => setBookingType(e.target.value as "hotel" | "package")}
                className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
              >
                <option value="hotel">Hotel</option>
                <option value="package">Holiday Package</option>
              </select>
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="mb-guest" className="font-label text-label-md text-deep-slate">
                Lead Guest Name
              </label>
              <input
                id="mb-guest"
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="mb-dates" className="font-label text-label-md text-deep-slate">
                Stay Dates
              </label>
              <input
                id="mb-dates"
                type="text"
                required
                value={stayDates}
                onChange={(e) => setStayDates(e.target.value)}
                className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
              />
            </div>

            <div className="md:col-span-2 p-lg rounded-sm bg-canvas border border-ice-border grid grid-cols-1 sm:grid-cols-3 gap-md items-end">
              <div className="flex flex-col gap-xs">
                <label htmlFor="mb-cost" className="font-label text-label-md text-deep-slate">
                  Net Cost (THB)
                </label>
                <input
                  id="mb-cost"
                  type="number"
                  value={netCost}
                  onChange={(e) => setNetCost(Number(e.target.value))}
                  className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="mb-markup" className="font-label text-label-md text-deep-slate">
                  Agency Markup (THB)
                </label>
                <input
                  id="mb-markup"
                  type="number"
                  value={markup}
                  onChange={(e) => setMarkup(Number(e.target.value))}
                  className="w-full rounded-sm border-ice-border bg-surface text-deep-slate font-body text-body-md py-sm px-md tabular-nums"
                />
              </div>
              <div className="p-sm rounded-sm bg-surface-tint text-on-surface-tint flex items-center justify-between">
                <span className="font-label text-label-md">Total Client Fare</span>
                <span className="font-headline text-title-lg tabular-nums">
                  {formatPrice(totalClientFare)}
                </span>
              </div>
            </div>

            {exceedsCredit && (
              <div className="md:col-span-2 p-md rounded-sm bg-crimson-tint border border-crimson/30 text-on-crimson-tint flex items-center gap-sm font-body text-body-sm">
                <span className="material-symbols-outlined text-body-lg shrink-0" aria-hidden="true">
                  warning
                </span>
                <span>
                  Total client fare ({formatPrice(totalClientFare)}) exceeds your available agency credit of{" "}
                  <strong className="tabular-nums">{formatPrice(availableCreditThb)}</strong>. Top up wallet credit or
                  reduce net cost before issuing a voucher.
                </span>
              </div>
            )}

            <div className="md:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={exceedsCredit}
                className="inline-flex items-center gap-xs px-xl py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="font-label text-label-lg">Submit &amp; Generate Voucher + Invoice</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export function AgentPortalView(props: { initialSection?: "statements" | "manual" }) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas p-xl font-body text-muted-slate">Loading partner portal...</div>}>
      <AgentPortalContent {...props} />
    </Suspense>
  );
}
