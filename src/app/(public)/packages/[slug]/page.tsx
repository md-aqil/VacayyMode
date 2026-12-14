"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { StatePanel } from "@/components/ui";
import { PACKAGES } from "@/lib/mock-data";

export default function PackageDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { formatPrice, setCheckoutDraft } = useStorefront();

  const pkg = PACKAGES.find((p) => p.slug === params.slug);
  const relatedPackages = pkg ? PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 3) : PACKAGES.slice(0, 3);

  const [expandedDays, setExpandedDays] = useState<number[]>([1, 2]);
  const [travelDate, setTravelDate] = useState("2026-01-18");
  const [tierUpgrade, setTierUpgrade] = useState<number>(0);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);

  if (!pkg) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <Header />
        <main className="flex-1 w-full editorial-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="luggage"
            eyebrow="Itinerary Not Found"
            title={`We couldn’t find package "${params.slug}"`}
            description="This curated itinerary may be seasonal or no longer published. Explore active Thailand holiday packages or request a custom private tour."
            tone="teal"
            primaryAction={{ label: "Browse All Packages", href: "/packages", icon: "luggage" }}
            secondaryAction={{ label: "Request Custom Quote", href: "/contact-us", icon: "support_agent" }}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const toggleDay = (day: number) => {
    setExpandedDays((prev) => (prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]));
  };

  const totalTravelers = adults + children;
  const baseTotal = adults * pkg.priceThb + children * pkg.childPriceThb;
  const upgradeTotal = totalTravelers * tierUpgrade;
  const taxes = totalTravelers * 800;
  const grandTotal = baseTotal + upgradeTotal + taxes;

  const handleBookPackage = () => {
    setCheckoutDraft({
      type: "PACKAGE",
      title: `${pkg.title} ${pkg.subtitleHighlight.replace(".", "")}`,
      subtitle: `${tierUpgrade > 0 ? "Luxury 5★" : "Standard 4★"} Tier • ${pkg.durationLabel}`,
      dates: `Starts ${travelDate} (${pkg.durationLabel})`,
      checkIn: `${travelDate} (14:00)`,
      checkOut: `${pkg.nights} Nights Later (12:00)`,
      guestsSummary: `${adults} Adults${children > 0 ? `, ${children} Children` : ""}`,
      cancellationNote: "Free cancellation up to 14 days prior",
      baseFareThb: baseTotal + upgradeTotal,
      taxesThb: taxes,
      image: pkg.image,
    });
    router.push("/checkout");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      <main className="flex-1 w-full editorial-container mx-auto py-xl flex flex-col gap-2xl">
        {/* 1. BREADCRUMB, TITLE & 4-IMAGE EDITORIAL COLLAGE */}
        <section className="flex flex-col gap-md">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-xs text-muted-slate">
            <Link href="/" className="hover:text-deep-ocean-teal">
              <span className="font-body text-body-sm">Home</span>
            </Link>
            <span className="font-body text-body-sm">/</span>
            <Link href="/packages" className="hover:text-deep-ocean-teal">
              <span className="font-body text-body-sm">Holiday Packages</span>
            </Link>
            <span className="font-body text-body-sm">/</span>
            <span className="font-label text-label-md text-deep-slate">{pkg.title}</span>
          </nav>

          <div className="flex flex-col gap-sm">
            <h1 className="font-headline text-headline-lg md:text-display-lg text-deep-slate text-balance">
              {pkg.title}{" "}
              <span className="font-display italic text-sunset-coral-hover font-bold">
                {pkg.subtitleHighlight}
              </span>
            </h1>
            <div className="flex flex-wrap items-center gap-sm">
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface-tint text-on-surface-tint">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  schedule
                </span>
                <span className="font-label text-label-md">{pkg.durationLabel}</span>
              </span>
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate">
                <span className="material-symbols-outlined text-body-md text-deep-ocean-teal" aria-hidden="true">
                  location_on
                </span>
                <span className="font-label text-label-md">{pkg.destinationsLabel}</span>
              </span>
              <span className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-amber-tint text-on-amber-tint">
                <span
                  className="material-symbols-outlined text-body-md"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-label text-label-md">
                  {pkg.rating.toFixed(1)} ({pkg.reviewCount} Verified Reviews)
                </span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-sm rounded-lg overflow-hidden">
            <div className="md:col-span-6">
              <img src={pkg.gallery[0]} alt={pkg.title} className="w-full h-80 md:h-96 object-cover rounded-sm" />
            </div>
            <div className="md:col-span-6 grid grid-cols-2 gap-sm">
              <img src={pkg.gallery[1] || pkg.gallery[0]} alt={pkg.title} className="w-full h-44 md:h-48 object-cover rounded-sm" />
              <img src={pkg.gallery[2] || pkg.gallery[0]} alt={pkg.title} className="w-full h-44 md:h-48 object-cover rounded-sm" />
              <img
                src={pkg.gallery[3] || pkg.gallery[0]}
                alt={pkg.title}
                className="w-full h-44 md:h-48 object-cover rounded-sm col-span-2"
              />
            </div>
          </div>
        </section>

        {/* 2. TWO-COLUMN LAYOUT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          <div className="lg:col-span-8 flex flex-col gap-2xl">
            <div className="bg-surface rounded-md border border-ice-border p-lg grid grid-cols-2 sm:grid-cols-4 gap-md">
              {pkg.highlights.map((hl) => (
                <div key={hl.label} className="flex items-center gap-sm">
                  <span className="w-10 h-10 rounded-full bg-surface-tint text-deep-ocean-teal flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {hl.icon}
                    </span>
                  </span>
                  <span className="font-label text-label-md text-deep-slate">{hl.label}</span>
                </div>
              ))}
            </div>

            {/* Day-by-Day Vertical Expandable Itinerary Timeline */}
            <div className="flex flex-col gap-lg">
              <div className="flex items-center justify-between">
                <h2 className="font-headline text-headline-md text-deep-slate">Day-by-Day Itinerary</h2>
                <span className="font-body text-body-sm text-muted-slate">Click any day to expand details</span>
              </div>

              <div className="relative pl-lg border-l-2 border-dashed border-deep-ocean-teal/30 flex flex-col gap-lg">
                {pkg.itinerary.map((item) => {
                  const isExpanded = expandedDays.includes(item.day);
                  return (
                    <div key={item.day} className="relative bg-surface rounded-md border border-ice-border p-lg">
                      <span className="absolute -left-11 top-lg w-8 h-8 rounded-full bg-deep-ocean-teal text-on-primary flex items-center justify-center font-label text-label-sm">
                        D{item.day}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleDay(item.day)}
                        className="w-full flex items-center justify-between gap-md text-left"
                        aria-expanded={isExpanded}
                      >
                        <div>
                          <h3 className="font-title text-title-lg text-deep-slate">{item.title}</h3>
                          <div className="flex flex-wrap items-center gap-sm pt-xs">
                            {item.hotel && (
                              <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-canvas border border-ice-border text-deep-slate">
                                <span className="material-symbols-outlined text-body-sm text-deep-ocean-teal" aria-hidden="true">
                                  hotel
                                </span>
                                <span className="font-label text-label-sm">{item.hotel}</span>
                              </span>
                            )}
                            <span className="px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                              <span className="font-label text-label-sm">{item.meals}</span>
                            </span>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-deep-ocean-teal" aria-hidden="true">
                          {isExpanded ? "expand_less" : "expand_more"}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="pt-md mt-md border-t border-ice-border flex flex-col gap-sm">
                              <p className="font-body text-body-md text-muted-slate text-pretty">{item.description}</p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Inclusions vs Exclusions Split Card */}
            <div className="bg-surface rounded-md border border-ice-border p-lg grid grid-cols-1 md:grid-cols-2 gap-xl">
              <div className="flex flex-col gap-md">
                <h3 className="font-title text-title-lg text-deep-slate">What&apos;s Included</h3>
                <ul className="flex flex-col gap-sm">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-sm">
                      <span className="material-symbols-outlined text-emerald-green text-title-md shrink-0" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-body-md text-deep-slate">{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-md md:border-l md:border-ice-border md:pl-xl">
                <h3 className="font-title text-title-lg text-deep-slate">What&apos;s Excluded</h3>
                <ul className="flex flex-col gap-sm">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-sm">
                      <span className="material-symbols-outlined text-rose text-title-md shrink-0" aria-hidden="true">
                        cancel
                      </span>
                      <span className="font-body text-body-md text-muted-slate">{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Cancellation & Terms Summary */}
            <div className="bg-surface rounded-md border border-ice-border p-lg flex flex-col gap-sm">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-emerald-green text-title-md" aria-hidden="true">
                  verified_user
                </span>
                <h3 className="font-title text-title-md text-deep-slate">Cancellation &amp; Flexible Booking Terms</h3>
              </div>
              <p className="font-body text-body-md text-muted-slate text-pretty">{pkg.cancellationPolicy}</p>
            </div>
          </div>

          {/* RIGHT STICKY BOOKING WIDGET */}
          <aside className="lg:col-span-4 w-full lg:sticky lg:top-24 bg-surface rounded-md border border-ice-border shadow-ocean p-lg flex flex-col gap-md">
            <div className="pb-md border-b border-ice-border">
              <p className="font-body text-body-sm text-muted-slate">Starting from</p>
              <div className="flex items-baseline gap-xs">
                <span className="font-headline text-headline-md text-deep-slate tabular-nums">
                  {formatPrice(pkg.priceThb + tierUpgrade)}
                </span>
                <span className="font-body text-body-md text-muted-slate">/ person</span>
              </div>
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="travel-date" className="font-label text-label-md text-deep-slate">
                Travel Start Date
              </label>
              <input
                id="travel-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm px-md focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
              />
            </div>

            <div className="flex flex-col gap-xs">
              <span className="font-label text-label-md text-deep-slate">Package Tier</span>
              <div className="grid grid-cols-1 gap-sm">
                <label
                  className={
                    tierUpgrade === 0
                      ? "flex items-center justify-between p-md rounded-sm border-2 border-deep-ocean-teal bg-surface-tint/40 cursor-pointer"
                      : "flex items-center justify-between p-md rounded-sm border border-ice-border bg-surface cursor-pointer"
                  }
                >
                  <div className="flex items-center gap-sm">
                    <input
                      type="radio"
                      name="package-tier"
                      checked={tierUpgrade === 0}
                      onChange={() => setTierUpgrade(0)}
                      className="text-deep-ocean-teal focus:ring-deep-ocean-teal"
                    />
                    <div>
                      <p className="font-label text-label-md text-deep-slate">Standard 4★</p>
                      <p className="font-body text-body-sm text-muted-slate">Ocean-view boutique stay</p>
                    </div>
                  </div>
                  <span className="font-label text-label-md text-deep-ocean-teal">Included</span>
                </label>

                <label
                  className={
                    tierUpgrade > 0
                      ? "flex items-center justify-between p-md rounded-sm border-2 border-deep-ocean-teal bg-surface-tint/40 cursor-pointer"
                      : "flex items-center justify-between p-md rounded-sm border border-ice-border bg-surface cursor-pointer"
                  }
                >
                  <div className="flex items-center gap-sm">
                    <input
                      type="radio"
                      name="package-tier"
                      checked={tierUpgrade > 0}
                      onChange={() => setTierUpgrade(pkg.luxuryUpgradeThb)}
                      className="text-deep-ocean-teal focus:ring-deep-ocean-teal"
                    />
                    <div>
                      <p className="font-label text-label-md text-deep-slate">Luxury 5★</p>
                      <p className="font-body text-body-sm text-muted-slate">Ocean Club Suite Upgrade</p>
                    </div>
                  </div>
                  <span className="font-label text-label-md text-deep-slate tabular-nums">
                    +{formatPrice(pkg.luxuryUpgradeThb)}
                  </span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-sm">
              <div className="p-sm rounded-sm border border-ice-border bg-canvas flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md text-deep-slate">Adults</p>
                  <p className="font-body text-body-sm text-muted-slate">12+ yrs</p>
                </div>
                <div className="flex items-center gap-xs">
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.max(1, a - 1))}
                    aria-label="Decrease adults"
                    className="w-7 h-7 rounded-full bg-surface border border-ice-border text-deep-slate flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="font-label text-label-md text-deep-slate tabular-nums w-4 text-center">{adults}</span>
                  <button
                    type="button"
                    onClick={() => setAdults((a) => Math.min(8, a + 1))}
                    aria-label="Increase adults"
                    className="w-7 h-7 rounded-full bg-surface border border-ice-border text-deep-slate flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="p-sm rounded-sm border border-ice-border bg-canvas flex items-center justify-between">
                <div>
                  <p className="font-label text-label-md text-deep-slate">Children</p>
                  <p className="font-body text-body-sm text-muted-slate">2–11 yrs</p>
                </div>
                <div className="flex items-center gap-xs">
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.max(0, c - 1))}
                    aria-label="Decrease children"
                    className="w-7 h-7 rounded-full bg-surface border border-ice-border text-deep-slate flex items-center justify-center"
                  >
                    -
                  </button>
                  <span className="font-label text-label-md text-deep-slate tabular-nums w-4 text-center">{children}</span>
                  <button
                    type="button"
                    onClick={() => setChildren((c) => Math.min(4, c + 1))}
                    aria-label="Increase children"
                    className="w-7 h-7 rounded-full bg-surface border border-ice-border text-deep-slate flex items-center justify-center"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-md border-t border-ice-border flex flex-col gap-xs">
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-muted-slate">
                  {adults} Adults{children > 0 ? `, ${children} Child` : ""}
                </span>
                <span className="font-body text-body-md text-deep-slate tabular-nums">{formatPrice(baseTotal)}</span>
              </div>
              {tierUpgrade > 0 && (
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-muted-slate">Luxury 5★ Upgrade</span>
                  <span className="font-body text-body-md text-deep-slate tabular-nums">{formatPrice(upgradeTotal)}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="font-body text-body-md text-muted-slate">Taxes &amp; Park Fees</span>
                <span className="font-body text-body-md text-deep-slate tabular-nums">{formatPrice(taxes)}</span>
              </div>
              <div className="pt-sm mt-xs border-t border-ice-border flex items-center justify-between">
                <span className="font-title text-title-md text-deep-slate">Total Package</span>
                <span className="font-headline text-headline-sm text-deep-slate tabular-nums">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-sm">
              <button
                type="button"
                onClick={handleBookPackage}
                className="w-full inline-flex items-center justify-center gap-xs px-lg py-md rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Book Package Online</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setInquirySent(false);
                  setInquiryOpen(true);
                }}
                className="w-full inline-flex items-center justify-center gap-xs px-lg py-sm rounded-full border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  mail
                </span>
                <span className="font-label text-label-md">Send Custom Inquiry</span>
              </button>
            </div>
          </aside>
        </section>

        {/* 3. BOTTOM ROW: MORE CURATED THAILAND PACKAGES */}
        <section className="flex flex-col gap-lg pt-lg border-t border-ice-border">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-deep-slate">More Curated Thailand Packages</h2>
            <Link href="/packages" className="inline-flex items-center gap-xs text-deep-ocean-teal hover:underline">
              <span className="font-label text-label-lg">View All Packages</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            {relatedPackages.map((rp) => (
              <article
                key={rp.slug}
                className="bg-surface rounded-md border border-ice-border overflow-hidden flex flex-col h-full"
              >
                <img src={rp.image} alt={rp.title} className="w-full h-44 object-cover" />
                <div className="p-md flex flex-col justify-between gap-sm flex-1">
                  <div>
                    <p className="font-label text-label-sm text-deep-ocean-teal">{rp.durationLabel}</p>
                    <h3 className="font-title text-title-md text-deep-slate">{rp.title}</h3>
                  </div>
                  <div className="flex items-center justify-between pt-sm border-t border-ice-border">
                    <span className="font-headline text-title-md text-deep-slate tabular-nums">
                      {formatPrice(rp.priceThb)}
                    </span>
                    <Link href={`/packages/${rp.slug}`} className="text-deep-ocean-teal hover:underline">
                      <span className="font-label text-label-md">Explore</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />

      {/* CUSTOM INQUIRY MODAL */}
      {inquiryOpen && (
        <div className="fixed inset-0 z-50 bg-midnight-lagoon/65 flex items-center justify-center p-lg">
          <div className="bg-surface rounded-lg border border-ice-border max-w-lg w-full p-xl shadow-ocean flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-deep-slate">Custom Package Inquiry</h2>
              <button
                type="button"
                onClick={() => setInquiryOpen(false)}
                aria-label="Close inquiry modal"
                className="w-9 h-9 rounded-full bg-canvas text-deep-slate flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <p className="font-body text-body-md text-muted-slate">
              Want to extend nights, add private yacht charters, or customize transfers? Our Thailand specialists respond within 2 hours.
            </p>
            {inquirySent ? (
              <div className="p-md rounded-sm bg-emerald-tint text-on-emerald-tint font-body text-body-md">
                Inquiry sent! Our Bangkok &amp; Phuket concierge team will reach out shortly.
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full rounded-sm border-ice-border bg-canvas px-md py-sm font-body text-body-md"
                />
                <textarea
                  rows={3}
                  placeholder="Tell us your preferred dates or special requests..."
                  className="w-full rounded-sm border-ice-border bg-canvas px-md py-sm font-body text-body-md"
                />
                <button
                  type="button"
                  onClick={() => setInquirySent(true)}
                  className="w-full py-sm rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Send Inquiry to Concierge</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
