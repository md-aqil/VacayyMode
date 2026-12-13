import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HOTELS, PACKAGES } from "@/lib/mock-data";

export function AboutLegalView({ mode }: { mode: "about" | "terms" | "privacy" }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex flex-col gap-2xl">
        {/* 1. ABOUT US EDITORIAL STORY & VISUAL HIGHLIGHTS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-md">
            <span className="font-label text-label-sm uppercase tracking-widest text-deep-ocean-teal">
              {mode === "about"
                ? "ABOUT VACAYYMODE"
                : mode === "terms"
                ? "TERMS & CONDITIONS"
                : "PRIVACY & PDPA"}
            </span>
            <h1 className="font-headline text-headline-lg md:text-display-lg text-deep-slate text-balance">
              Curating Thailand’s Finest{" "}
              <span className="font-display italic text-sunset-coral-hover">Hospitality.</span>
            </h1>
            <p className="font-body text-body-lg text-muted-slate max-w-prose text-pretty">
              Founded in Bangkok, VacayyMode bridges luxury Thai resorts and discerning global travelers alongside verified B2B travel agencies—combining editorial curation with real-time rate-hold fintech.
            </p>
            <div className="grid grid-cols-3 gap-md pt-sm">
              <div className="bg-surface rounded-md border border-ice-border p-md">
                <p className="font-headline text-headline-sm text-deep-ocean-teal tabular-nums">1,200+</p>
                <p className="font-body text-body-sm text-muted-slate">Thai Properties</p>
              </div>
              <div className="bg-surface rounded-md border border-ice-border p-md">
                <p className="font-headline text-headline-sm text-deep-ocean-teal tabular-nums">350+</p>
                <p className="font-body text-body-sm text-muted-slate">B2B Agencies</p>
              </div>
              <div className="bg-surface rounded-md border border-ice-border p-md">
                <p className="font-headline text-headline-sm text-deep-ocean-teal tabular-nums">24/7</p>
                <p className="font-body text-body-sm text-muted-slate">Local Concierge</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-2 gap-sm">
            <img
              src={HOTELS[0].images[0]}
              alt="Bangkok riverside luxury"
              className="w-full h-64 object-cover rounded-md"
            />
            <img
              src={PACKAGES[4].image}
              alt="Yao Noi island villa"
              className="w-full h-64 object-cover rounded-md"
            />
          </div>
        </section>

        {/* 2. TERMS & PRIVACY READING LAYOUT WITH STICKY TOC SIDEBAR */}
        <section className="pt-xl border-t border-ice-border grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-sm">
            <h2 className="font-title text-title-md text-deep-slate">Legal Contents</h2>
            <a href="#terms-booking" className="text-deep-ocean-teal hover:underline font-label text-label-md">
              1. Booking &amp; Rate-Hold Terms
            </a>
            <a href="#terms-cancellation" className="text-muted-slate hover:text-deep-ocean-teal font-label text-label-md">
              2. Cancellations &amp; Refunds
            </a>
            <a href="#privacy-data" className="text-muted-slate hover:text-deep-ocean-teal font-label text-label-md">
              3. PDPA &amp; Privacy Policy
            </a>
            <a href="#privacy-security" className="text-muted-slate hover:text-deep-ocean-teal font-label text-label-md">
              4. Payment &amp; Data Security
            </a>
          </aside>

          <div className="lg:col-span-8 bg-surface rounded-md border border-ice-border p-xl flex flex-col gap-xl">
            <article id="terms-booking" className="flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-deep-slate">
                1. Terms &amp; Conditions — Booking &amp; Rate-Hold
              </h3>
              <p className="font-body text-body-md text-muted-slate max-w-prose text-pretty">
                All hotel and holiday package rates displayed on VacayyMode include applicable Thai VAT and service charges unless explicitly noted. Search sessions hold live supplier inventory for 20 minutes; once expired, rates are refreshed prior to checkout.
              </p>
            </article>

            <article id="terms-cancellation" className="flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-deep-slate">2. Cancellations &amp; Refunds</h3>
              <p className="font-body text-body-md text-muted-slate max-w-prose text-pretty">
                Refundable bookings cancelled prior to the property’s stated deadline receive a 100% refund to the original card or B2B Agent Credit Wallet within 3–5 business days. Non-refundable rates are strictly final upon confirmation.
              </p>
            </article>

            <article id="privacy-data" className="flex flex-col gap-xs pt-md border-t border-ice-border">
              <h3 className="font-headline text-headline-sm text-deep-slate">
                3. Privacy Policy &amp; Thailand PDPA Compliance
              </h3>
              <p className="font-body text-body-md text-muted-slate max-w-prose text-pretty">
                VacayyMode processes traveler names, passport-matching guest details, and contact information solely to issue hotel vouchers, tax invoices, and concierge support in full compliance with Thailand’s Personal Data Protection Act (PDPA).
              </p>
            </article>

            <article id="privacy-security" className="flex flex-col gap-xs">
              <h3 className="font-headline text-headline-sm text-deep-slate">
                4. Payment &amp; 256-Bit SSL Security
              </h3>
              <p className="font-body text-body-md text-muted-slate max-w-prose text-pretty">
                Card transactions are tokenized via PCI-DSS Level 1 payment processors. VacayyMode never stores raw card numbers on its servers.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
