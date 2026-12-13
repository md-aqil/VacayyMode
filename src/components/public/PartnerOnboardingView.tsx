"use client";

import React, { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export function PartnerOnboardingView({ initialTab = "b2b" }: { initialTab?: "b2b" | "property" }) {
  const [tab, setTab] = useState<"b2b" | "property">(initialTab);
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      <section className="bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary py-2xl">
        <div className="w-full editorial-container mx-auto flex flex-col gap-md">
          <span className="font-label text-label-sm uppercase tracking-widest text-coral-tint">
            B2B AGENCIES &amp; THAI HOSPITALITY
          </span>
          <h1 className="font-headline text-headline-lg md:text-display-lg text-on-primary text-balance">
            Grow Your Thailand Business with <span className="font-display italic text-coral-tint">VacayyMode.</span>
          </h1>
          <p className="font-body text-body-lg text-surface-tint max-w-prose">
            Join Thailand’s fastest-growing luxury distribution network as a verified B2B travel agency or direct resort partner.
          </p>

          <div className="inline-flex p-xs rounded-full bg-surface/15 border border-on-primary/25 self-start">
            <button
              type="button"
              onClick={() => {
                setTab("b2b");
                setSubmitted(false);
              }}
              className={
                tab === "b2b"
                  ? "px-lg py-xs rounded-full bg-surface text-deep-ocean-teal"
                  : "px-lg py-xs rounded-full text-on-primary"
              }
            >
              <span className="font-label text-label-md">Become a Partner (B2B)</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("property");
                setSubmitted(false);
              }}
              className={
                tab === "property"
                  ? "px-lg py-xs rounded-full bg-surface text-deep-ocean-teal"
                  : "px-lg py-xs rounded-full text-on-primary"
              }
            >
              <span className="font-label text-label-md">List Your Property</span>
            </button>
          </div>
        </div>
      </section>

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex flex-col gap-2xl">
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          {[
            {
              icon: "sell",
              title: "Wholesale Thailand Rates",
              desc: "Contracted net rates across 1,200+ luxury resorts & boutique villas.",
            },
            {
              icon: "account_balance_wallet",
              title: "Instant B2B Credit Wallet",
              desc: "Settle bookings immediately with live credit limits and monthly statements.",
            },
            {
              icon: "description",
              title: "Automated Voucher + Invoice",
              desc: "White-label-ready unified vouchers and official Thai tax invoices.",
            },
            {
              icon: "dashboard",
              title: "Dedicated Agent Dashboard",
              desc: "Build client quotations, manage markups, and track all bookings in one place.",
            },
          ].map((card) => (
            <div key={card.title} className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-sm">
              <span className="w-10 h-10 rounded-full bg-surface-tint text-deep-ocean-teal flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {card.icon}
                </span>
              </span>
              <h2 className="font-title text-title-md text-deep-slate">{card.title}</h2>
              <p className="font-body text-body-sm text-muted-slate">{card.desc}</p>
            </div>
          ))}
        </section>

        <section className="bg-surface rounded-lg border border-ice-border shadow-ocean p-xl max-w-3xl w-full mx-auto flex flex-col gap-lg">
          <div>
            <h2 className="font-headline text-headline-sm text-deep-slate">
              {tab === "b2b" ? "B2B Travel Agency Application" : "List Your Thailand Property"}
            </h2>
            <p className="font-body text-body-md text-muted-slate">
              Our partner onboarding team reviews trade licenses within 24 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="p-lg rounded-md bg-emerald-tint text-on-emerald-tint flex flex-col gap-sm">
              <p className="font-title text-title-md">Application Submitted!</p>
              <p className="font-body text-body-md">
                Our Bangkok onboarding desk is reviewing your credentials and will send portal setup instructions within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="self-start px-md py-xs rounded-full bg-surface text-deep-ocean-teal font-label text-label-md"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-md"
            >
              <div className="sm:col-span-2 flex flex-col gap-xs">
                <label htmlFor="partner-org" className="font-label text-label-md text-deep-slate">
                  {tab === "b2b" ? "Agency Name *" : "Hotel / Resort / Villa Name *"}
                </label>
                <input
                  id="partner-org"
                  type="text"
                  required
                  placeholder={tab === "b2b" ? "Siam Horizon Travels Co., Ltd." : "Andaman Cliff Sanctuary"}
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="partner-contact" className="font-label text-label-md text-deep-slate">
                  Contact Person *
                </label>
                <input
                  id="partner-contact"
                  type="text"
                  required
                  placeholder="Full name"
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="partner-email" className="font-label text-label-md text-deep-slate">
                  Business Email *
                </label>
                <input
                  id="partner-email"
                  type="email"
                  required
                  placeholder="partners@agency.com"
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="partner-phone" className="font-label text-label-md text-deep-slate">
                  Phone Number *
                </label>
                <input
                  id="partner-phone"
                  type="tel"
                  required
                  placeholder="+66 2 000 0000"
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                />
              </div>
              <div className="flex flex-col gap-xs">
                <label htmlFor="partner-city" className="font-label text-label-md text-deep-slate">
                  Country / City *
                </label>
                <input
                  id="partner-city"
                  type="text"
                  required
                  placeholder="Bangkok, Thailand"
                  className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-slate">
                  {tab === "b2b" ? "Trade License Upload (PDF / JPG) *" : "Property Hotel License Upload (PDF / JPG) *"}
                </span>
                <label className="p-lg rounded-md border-2 border-dashed border-deep-ocean-teal/30 bg-canvas flex flex-col items-center justify-center gap-xs cursor-pointer hover:bg-surface-tint/40 transition-colors duration-state-change">
                  <span className="material-symbols-outlined text-headline-sm text-deep-ocean-teal" aria-hidden="true">
                    cloud_upload
                  </span>
                  <span className="font-label text-label-md text-deep-slate">
                    {fileName ? `Selected: ${fileName}` : "Click to upload TAT / Business License"}
                  </span>
                  <span className="font-body text-body-sm text-muted-slate">Maximum file size 10 MB</span>
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name || null)}
                  />
                </label>
              </div>

              <div className="sm:col-span-2 pt-sm">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-xs py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Submit Application</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </form>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
