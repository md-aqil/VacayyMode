"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { Badge, StatePanel } from "@/components/ui";

function SharedQuoteContent() {
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { formatPrice, setCheckoutDraft } = useStorefront();

  const [requestedRefresh, setRequestedRefresh] = useState(false);

  const isExpired = searchParams.get("expired") === "1" || params.id.toLowerCase().includes("expired");

  if (isExpired) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <Header />
        <main className="flex-1 w-full checkout-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="event_busy"
            eyebrow={`Quotation ${params.id} • Expired`}
            title="This hotel proposal has expired."
            description="Quoted supplier rates and room allocations are held for a limited validity window. Ask your travel advisor for an updated quote or check live availability directly."
            tone="amber"
            meta={[
              { label: "Proposal ID", value: params.id },
              { label: "Prepared By", value: "Siam Horizon Travels" },
              { label: "Status", value: "Expired" },
            ]}
            primaryAction={{
              label: requestedRefresh ? "Refresh Request Sent" : "Request Updated Quote",
              onClick: () => setRequestedRefresh(true),
              icon: requestedRefresh ? "check_circle" : "refresh",
              disabled: requestedRefresh,
            }}
            secondaryAction={{ label: "Check Live Hotel Rates", href: "/hotels/search", icon: "hotel" }}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const quoteTotalThb = 63150;

  const handleApproveAndPay = () => {
    setCheckoutDraft({
      type: "HOTEL",
      title: "Avani+ Riverside Bangkok",
      subtitle: "Deluxe River View King (BB) + Junior Suite (HB)",
      dates: "14 Jan – 19 Jan 2026 (5 Nights)",
      checkIn: "14 Jan 2026 (15:00)",
      checkOut: "19 Jan 2026 (12:00)",
      guestsSummary: "2 Rooms • 4 Adults",
      cancellationNote: "Free Cancellation before 12 Jan",
      baseFareThb: 55888,
      taxesThb: 7262,
      image: "/images/hotel-riverside-pool.jpg",
    });
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />

      <main className="flex-1 w-full checkout-container mx-auto py-xl flex flex-col gap-xl">
        <section className="bg-surface rounded-md border border-ice-border shadow-ocean p-xl flex flex-col gap-lg">
          <div className="flex flex-wrap items-start justify-between gap-md pb-lg border-b border-ice-border">
            <div>
              <div className="flex flex-wrap items-center gap-sm mb-xs">
                <Badge variant="emerald">Active Client Proposal</Badge>
                <span className="font-label text-label-sm text-muted-slate tabular-nums">Ref: {params.id}</span>
              </div>
              <h1 className="font-headline text-headline-md text-deep-slate">
                Curated Stay Proposal: Avani+ Riverside Bangkok
              </h1>
              <p className="font-body text-body-md text-muted-slate mt-xs">
                Prepared by Siam Horizon Travels Co., Ltd. • Valid through 10 Jan 2026
              </p>
            </div>

            <div className="text-left sm:text-right">
              <p className="font-body text-body-sm text-muted-slate">Quoted Package Total</p>
              <p className="font-headline text-headline-md text-deep-ocean-teal tabular-nums">
                {formatPrice(quoteTotalThb)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
            <article className="rounded-sm bg-canvas border border-ice-border p-lg flex flex-col gap-xs">
              <span className="font-label text-label-sm text-deep-ocean-teal">Option 1 • 5 Nights</span>
              <h2 className="font-title text-title-md text-deep-slate">Deluxe River View King (Bed &amp; Breakfast)</h2>
              <p className="font-body text-body-sm text-muted-slate">14 Jan – 19 Jan 2026 • Free Cancellation</p>
              <p className="font-headline text-title-md text-deep-slate pt-xs tabular-nums">{formatPrice(24250)}</p>
            </article>
            <article className="rounded-sm bg-canvas border border-ice-border p-lg flex flex-col gap-xs">
              <span className="font-label text-label-sm text-deep-ocean-teal">Option 2 • 5 Nights</span>
              <h2 className="font-title text-title-md text-deep-slate">Junior River View Suite (Half Board)</h2>
              <p className="font-body text-body-sm text-muted-slate">14 Jan – 19 Jan 2026 • Free Cancellation</p>
              <p className="font-headline text-title-md text-deep-slate pt-xs tabular-nums">{formatPrice(38900)}</p>
            </article>
          </div>

          <div className="pt-md border-t border-ice-border flex flex-wrap items-center justify-between gap-md">
            <div className="flex flex-wrap items-center gap-sm">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-xs px-lg py-sm rounded-full border border-deep-ocean-teal text-deep-ocean-teal font-label text-label-md hover:bg-surface-tint"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  download
                </span>
                Download Proposal PDF
              </button>
              <Link
                href="/hotels/AVANI-BKK-002"
                className="inline-flex items-center gap-xs px-lg py-sm rounded-full border border-ice-border text-deep-slate font-label text-label-md hover:bg-canvas"
              >
                Inspect Hotel Gallery
              </Link>
            </div>

            <button
              type="button"
              onClick={handleApproveAndPay}
              className="inline-flex items-center gap-xs px-xl py-md rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white font-label text-label-lg shadow-ocean"
            >
              <span>Approve &amp; Proceed to Checkout</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function SharedQuotePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas p-xl font-body text-muted-slate">Loading proposal...</div>}>
      <SharedQuoteContent />
    </Suspense>
  );
}
