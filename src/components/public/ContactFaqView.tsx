"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

const FAQ_ITEMS = [
  {
    id: "faq-1",
    cat: "bookings",
    q: "When do I receive my hotel voucher and official tax invoice?",
    a: "Immediately upon payment confirmation. Both your Hotel Voucher and Official Tax Invoice are generated as a unified document on screen and emailed to your lead contact.",
  },
  {
    id: "faq-2",
    cat: "payments",
    q: "Which currencies are supported for checkout?",
    a: "You can browse rates in THB, USD, EUR, GBP, CHF, and AUD. All final settlements are processed transparently in Thai Baht (THB) with zero hidden FX markups.",
  },
  {
    id: "faq-3",
    cat: "b2b",
    q: "How do verified B2B travel agents use the Credit Wallet?",
    a: "Approved agencies receive a dedicated THB credit limit and can settle bookings with one click at checkout, with real-time running balance statements in the Agent Portal.",
  },
  {
    id: "faq-4",
    cat: "cancellations",
    q: "How long do refunds take for free-cancellation bookings?",
    a: "Refundable bookings cancelled before the property's cutoff date are refunded immediately to your B2B Agent Credit Wallet or within 3–5 business days back to your Stripe card.",
  },
  {
    id: "faq-5",
    cat: "packages",
    q: "Can holiday packages be customized with extra nights or private yachts?",
    a: "Yes! Every curated package includes a 'Send Custom Inquiry' option so our Phuket & Bangkok specialists can tailor room categories, transfers, or yacht charters.",
  },
];

export function ContactFaqView({ initialFocus = "contact" }: { initialFocus?: "contact" | "faq" }) {
  const [faqCategory, setFaqCategory] = useState("all");
  const [faqQuery, setFaqQuery] = useState("");
  const [openFaqIds, setOpenFaqIds] = useState<string[]>(["faq-1"]);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const visibleFaqs = FAQ_ITEMS.filter((item) => {
    const catOk = faqCategory === "all" || item.cat === faqCategory;
    const queryOk =
      !faqQuery.trim() ||
      item.q.toLowerCase().includes(faqQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(faqQuery.toLowerCase());
    return catOk && queryOk;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      {/* 1. COMPACT DEEP OCEAN TEAL EDITORIAL BANNER */}
      <section className="bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary py-2xl">
        <div className="w-full editorial-container mx-auto flex flex-col gap-sm">
          <span className="font-label text-label-sm uppercase tracking-widest text-coral-tint">
            24/7 THAILAND CONCIERGE &amp; SUPPORT
          </span>
          <h1 className="font-headline text-headline-lg md:text-display-lg text-on-primary text-balance">
            {initialFocus === "faq" ? (
              <>
                Frequently Asked <span className="font-display italic text-coral-tint">Questions.</span>
              </>
            ) : (
              <>
                How Can We <span className="font-display italic text-coral-tint">Help You?</span>
              </>
            )}
          </h1>
          <p className="font-body text-body-lg text-surface-tint max-w-prose">
            Reach our Bangkok hospitality desk directly or explore instant answers below.
          </p>
        </div>
      </section>

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex flex-col gap-2xl">
        {initialFocus === "contact" && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <aside className="lg:col-span-4 bg-deep-ocean-teal text-on-primary rounded-md p-xl shadow-ocean flex flex-col gap-lg">
              <div>
                <h2 className="font-headline text-headline-sm text-on-primary">Bangkok Concierge Desk</h2>
                <p className="font-body text-body-md text-surface-tint pt-xs">
                  Direct support for travelers &amp; B2B partner agencies.
                </p>
              </div>

              <div className="flex flex-col gap-md">
                <div className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-coral-tint" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-surface-tint">24/7 Hotline</p>
                    <p className="font-headline text-title-md text-on-primary tabular-nums">+66 0803002866</p>
                  </div>
                </div>

                <div className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-coral-tint" aria-hidden="true">
                    mail
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-surface-tint">Email Support</p>
                    <p className="font-headline text-title-md text-on-primary">info@vacayymode.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-sm">
                  <span className="material-symbols-outlined text-coral-tint" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <p className="font-label text-label-sm text-surface-tint">Bangkok Office Hours</p>
                    <p className="font-body text-body-md text-surface-tint">Mon – Sun: 08:00 – 22:00 ICT</p>
                  </div>
                </div>
              </div>

              <a
                href="https://wa.me/66803002866"
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex items-center justify-center gap-xs py-sm px-md rounded-full bg-emerald-tint text-on-emerald-tint hover:bg-surface transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="font-label text-label-lg">Chat on WhatsApp</span>
              </a>
            </aside>

            <div className="lg:col-span-8 bg-surface rounded-md border border-ice-border p-xl shadow-sm flex flex-col gap-lg">
              <h2 className="font-headline text-headline-sm text-deep-slate">Send an Inquiry or Feedback</h2>

              {inquirySubmitted ? (
                <div className="p-lg rounded-md bg-emerald-tint text-on-emerald-tint flex flex-col gap-sm">
                  <p className="font-title text-title-md">Inquiry Received</p>
                  <p className="font-body text-body-md">
                    Thank you for reaching out. Our Bangkok hospitality team has logged your request and will reply shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInquirySubmitted(false)}
                    className="self-start px-md py-xs rounded-full bg-surface text-deep-ocean-teal font-label text-label-md"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setInquirySubmitted(true);
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-md"
                >
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-name" className="font-label text-label-md text-deep-slate">
                      Full Name *
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-phone" className="font-label text-label-md text-deep-slate">
                      Phone *
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="+66 81 234 5678"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-email" className="font-label text-label-md text-deep-slate">
                      Email *
                    </label>
                    <input
                      id="inq-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-type" className="font-label text-label-md text-deep-slate">
                      Feedback Type
                    </label>
                    <select
                      id="inq-type"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    >
                      <option>Booking Assistance</option>
                      <option>Custom Holiday Request</option>
                      <option>B2B Partner Support</option>
                      <option>General Feedback</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-topic" className="font-label text-label-md text-deep-slate">
                      Related Topic
                    </label>
                    <select
                      id="inq-topic"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    >
                      <option>Date / Guest Amendment</option>
                      <option>Voucher &amp; Tax Invoice</option>
                      <option>Refund Status</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label htmlFor="inq-product" className="font-label text-label-md text-deep-slate">
                      Product
                    </label>
                    <select
                      id="inq-product"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    >
                      <option>Hotels</option>
                      <option>Holiday Packages</option>
                      <option>B2B Credit Wallet</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-xs">
                    <label htmlFor="inq-ref" className="font-label text-label-md text-deep-slate">
                      Booking Reference (Optional)
                    </label>
                    <input
                      id="inq-ref"
                      type="text"
                      placeholder="VM-2026-XXXXXX"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="sm:col-span-2 flex flex-col gap-xs">
                    <label htmlFor="inq-msg" className="font-label text-label-md text-deep-slate">
                      Message *
                    </label>
                    <textarea
                      id="inq-msg"
                      rows={3}
                      required
                      placeholder="How can our Thailand specialists assist you?"
                      className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md"
                    />
                  </div>
                  <div className="sm:col-span-2 flex justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-xs px-xl py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                    >
                      <span className="font-label text-label-lg">Submit Inquiry</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>
        )}

        {/* 3. SEARCHABLE FAQ WITH CATEGORY FILTER PILLS & ACCORDIONS */}
        <section className={`${initialFocus === "contact" ? "pt-xl border-t border-ice-border" : ""} flex flex-col gap-lg`}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h2 className="font-headline text-headline-md text-deep-slate">Frequently Asked Questions</h2>
              <p className="font-body text-body-md text-muted-slate">
                Instant clarity on bookings, multi-currency payments, and B2B agency accounts.
              </p>
            </div>
            <input
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Search FAQ keywords..."
              className="w-full md:w-72 rounded-full border-ice-border bg-surface px-md py-sm font-body text-body-md"
            />
          </div>

          <div className="flex flex-wrap items-center gap-xs">
            {[
              { id: "all", label: "All Topics" },
              { id: "bookings", label: "Bookings & Vouchers" },
              { id: "payments", label: "Payments & Currency" },
              { id: "cancellations", label: "Cancellations & Refunds" },
              { id: "b2b", label: "B2B Travel Agents" },
              { id: "packages", label: "Holiday Packages" },
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFaqCategory(cat.id)}
                className={
                  faqCategory === cat.id
                    ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                    : "px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate"
                }
              >
                <span className="font-label text-label-md">{cat.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-sm">
            {visibleFaqs.map((item) => {
              const isOpen = openFaqIds.includes(item.id);
              return (
                <article key={item.id} className="bg-surface rounded-md border border-ice-border p-lg">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="w-full flex items-center justify-between gap-md text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-title text-title-md text-deep-slate">{item.q}</span>
                    <span className="material-symbols-outlined text-deep-ocean-teal" aria-hidden="true">
                      {isOpen ? "expand_less" : "expand_more"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pt-sm font-body text-body-md text-muted-slate">{item.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
