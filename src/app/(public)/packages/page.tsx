"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useMemo, useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { PackagesSkeleton, StatePanel } from "@/components/ui";
import { HERO_IMAGES, PACKAGES } from "@/lib/mock-data";

type DurationFilter = "all" | "2-3" | "4-5" | "5-8" | "2-9";

function PackagesCatalogContent() {
  const searchParams = useSearchParams();
  const { formatPrice } = useStorefront();

  const paramDest = searchParams.get("dest")?.toLowerCase() || "";
  const paramDur = (searchParams.get("duration") as DurationFilter) || "all";

  const initialDestKey =
    paramDest.includes("krabi")
      ? "krabi"
      : paramDest.includes("samui") || paramDest.includes("bangkok")
      ? "bangkok-samui"
      : paramDest.includes("chiang")
      ? "chiang-mai"
      : paramDest.includes("phuket")
      ? "phuket"
      : "all";

  const [destFilter, setDestFilter] = useState<string>(initialDestKey);
  const [durationFilter, setDurationFilter] = useState<DurationFilter>(
    ["2-3", "4-5", "5-8", "2-9"].includes(paramDur) ? paramDur : "all"
  );
  const paramBudget = Number(searchParams.get("budget"));
  const [maxBudgetThb, setMaxBudgetThb] = useState<number>(
    Number.isFinite(paramBudget) && paramBudget >= 8000 && paramBudget <= 45000 ? paramBudget : 45000
  );

  const matchDuration = (days: number, filter: DurationFilter) => {
    if (filter === "all") return true;
    if (filter === "2-3") return days >= 2 && days <= 3;
    if (filter === "4-5") return days >= 4 && days <= 5;
    if (filter === "5-8") return days >= 5 && days <= 8;
    if (filter === "2-9") return days >= 2 && days <= 9;
    return true;
  };

  const filteredPackages = useMemo(() => {
    return PACKAGES.filter((pkg) => {
      const destOk = destFilter === "all" || pkg.destinationKey === destFilter;
      const durOk = matchDuration(pkg.days, durationFilter);
      const priceOk = pkg.priceThb <= maxBudgetThb;
      return destOk && durOk && priceOk;
    });
  }, [destFilter, durationFilter, maxBudgetThb]);

  const resetFilters = () => {
    setDestFilter("all");
    setDurationFilter("all");
    setMaxBudgetThb(45000);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" />

      {/* 1. EDITORIAL TEAL-GRADIENT MINI-HERO WITH FLOATING POSTCARD VISUAL */}
      <section className="relative bg-gradient-to-br from-deep-ocean-teal to-midnight-lagoon text-on-primary overflow-hidden">
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
          viewBox="0 0 1440 420"
          fill="none"
          aria-hidden="true"
        >
          <path d="M120 340 C 420 120, 820 380, 1240 110" stroke="#E6F2FF" strokeWidth="2" strokeDasharray="6 8" />
          <circle cx="1240" cy="110" r="5" fill="#FF5A36" />
        </svg>

        <div className="relative z-10 w-full editorial-container mx-auto pt-2xl pb-3xl grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-md">
            <div className="inline-flex items-center gap-sm">
              <span className="w-8 h-px bg-coral-tint" />
              <span className="font-label text-label-sm uppercase tracking-widest text-coral-tint">
                CURATED THAILAND JOURNEYS
              </span>
            </div>
            <h1 className="font-headline text-headline-lg md:text-display-lg text-on-primary text-balance">
              Handcrafted Thailand <span className="font-display italic text-coral-tint font-bold">Escapes.</span>
            </h1>
            <p className="font-body text-body-lg text-surface-tint max-w-prose text-pretty">
              Seamless multi-island itineraries combining handpicked 4★ &amp; 5★ resorts, private longtail charters, and local concierge support across every region.
            </p>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="postcard-tilt bg-surface text-deep-slate rounded-md p-sm shadow-ocean max-w-sm w-full border border-ice-border">
              <div className="relative rounded-sm overflow-hidden">
                <img
                  src={HERO_IMAGES.phuketPostcard}
                  alt="Andaman turquoise bay and limestone cliffs"
                  className="w-full h-48 object-cover"
                />
                <span className="absolute top-sm right-sm inline-flex items-center gap-xs px-sm py-xs rounded-full bg-midnight-lagoon/80 text-on-primary">
                  <span className="material-symbols-outlined text-body-sm text-warm-amber" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-label text-label-sm">THAILAND • 2026</span>
                </span>
              </div>
              <div className="pt-sm px-xs pb-xs flex items-center justify-between gap-sm">
                <div>
                  <p className="font-label text-label-md text-deep-slate">Phuket &amp; Phi Phi 4N/5D</p>
                  <p className="font-body text-body-sm text-muted-slate">From {formatPrice(12000)} / person</p>
                </div>
                <Link
                  href="/packages/phuket-phi-phi-escape"
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change"
                >
                  <span className="font-label text-label-md">View</span>
                  <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEARCH / FILTER BAR */}
      <section aria-label="Filter holiday packages" className="relative z-20 w-full editorial-container mx-auto -mt-xl">
        <div className="bg-surface rounded-lg border border-ice-border shadow-ocean p-lg flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
          <div className="flex flex-col gap-xs lg:w-64">
            <label htmlFor="filter-destination" className="font-label text-label-md text-deep-slate">
              Destination
            </label>
            <select
              id="filter-destination"
              value={destFilter}
              onChange={(e) => setDestFilter(e.target.value)}
              className="w-full rounded-sm border-ice-border bg-canvas text-deep-slate font-body text-body-md py-sm pl-md pr-xl focus:border-deep-ocean-teal focus:ring-deep-ocean-teal"
            >
              <option value="all">All Thailand Regions</option>
              <option value="phuket">Phuket &amp; Phi Phi</option>
              <option value="krabi">Krabi &amp; Andaman</option>
              <option value="bangkok-samui">Bangkok &amp; Koh Samui</option>
              <option value="chiang-mai">Chiang Mai &amp; North</option>
            </select>
          </div>

          <div className="flex flex-col gap-xs">
            <span className="font-label text-label-md text-deep-slate">Duration</span>
            <div className="flex flex-wrap items-center gap-xs">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "2-3", label: "2–3 Days" },
                  { id: "4-5", label: "4–5 Days" },
                  { id: "5-8", label: "5–8 Days" },
                  { id: "2-9", label: "2–9 Days" },
                ] as { id: DurationFilter; label: string }[]
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDurationFilter(d.id)}
                  className={
                    durationFilter === d.id
                      ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary transition-colors duration-state-change"
                      : "px-md py-xs rounded-full bg-canvas border border-ice-border text-deep-slate hover:bg-surface-tint transition-colors duration-state-change"
                  }
                >
                  <span className="font-label text-label-md">{d.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-xs lg:w-72">
            <div className="flex items-center justify-between">
              <label htmlFor="budget-slider" className="font-label text-label-md text-deep-slate">
                Max Budget / Person
              </label>
              <span className="font-headline text-label-md text-deep-ocean-teal tabular-nums">
                {formatPrice(maxBudgetThb)}
              </span>
            </div>
            <input
              id="budget-slider"
              type="range"
              min={8000}
              max={45000}
              step={1000}
              value={maxBudgetThb}
              onChange={(e) => setMaxBudgetThb(Number(e.target.value))}
              className="w-full accent-sunset-coral cursor-pointer"
            />
          </div>
        </div>
      </section>

      {/* 3. 3-COLUMN PACKAGES CATALOG GRID */}
      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex flex-col gap-xl">
        <div className="flex flex-wrap items-baseline justify-between gap-md">
          <div>
            <h2 className="font-headline text-headline-md text-deep-slate">Curated Holiday Packages</h2>
            <p className="font-body text-body-md text-muted-slate">
              Showing {filteredPackages.length} handcrafted Thailand{" "}
              {filteredPackages.length === 1 ? "itinerary" : "itineraries"}
            </p>
          </div>
          <button type="button" onClick={resetFilters} className="text-deep-ocean-teal hover:underline">
            <span className="font-label text-label-md">Reset All Filters</span>
          </button>
        </div>

        {filteredPackages.length === 0 ? (
          <StatePanel
            icon="travel_explore"
            eyebrow="No Matching Packages"
            title="No holiday itineraries match those filters."
            description="Try expanding your budget cap, switching destination, or resetting all filters. Looking for a bespoke Thailand trip? Our concierge builds custom group and honeymoon itineraries."
            tone="teal"
            compact
            primaryAction={{ label: "Reset All Filters", onClick: resetFilters, icon: "refresh" }}
            secondaryAction={{ label: "Request Custom Itinerary", href: "/contact-us", icon: "support_agent" }}
          />
        ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
          {filteredPackages.map((pkg) => (
            <article
              key={pkg.slug}
              className="bg-surface rounded-md border border-ice-border overflow-hidden flex flex-col h-full shadow-sm hover:shadow-ocean transition-shadow duration-card-hover"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={pkg.image} alt={pkg.title} className="w-full h-full object-cover" />
                <span className="absolute top-md left-md px-sm py-xs rounded-full bg-surface/95 text-deep-slate">
                  <span className="font-label text-label-sm">{pkg.durationLabel}</span>
                </span>
                <span className="absolute top-md right-md inline-flex items-center gap-xs px-sm py-xs rounded-full bg-amber-tint text-on-amber-tint">
                  <span
                    className="material-symbols-outlined text-body-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    star
                  </span>
                  <span className="font-label text-label-sm">{pkg.rating.toFixed(1)}</span>
                </span>
              </div>
              <div className="p-lg flex flex-col justify-between gap-md flex-1">
                <div className="flex flex-col gap-sm">
                  <h3 className="font-title text-title-lg text-deep-slate text-balance">
                    {pkg.title} {pkg.subtitleHighlight.replace(".", "")}
                  </h3>
                  <p className="font-body text-body-md text-muted-slate text-pretty">{pkg.summary}</p>
                  <div className="flex flex-wrap items-center gap-md pt-xs text-deep-ocean-teal">
                    <span className="inline-flex items-center gap-xs">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        hotel
                      </span>
                      <span className="font-label text-label-sm">Hotel</span>
                    </span>
                    <span className="inline-flex items-center gap-xs">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        directions_car
                      </span>
                      <span className="font-label text-label-sm">Transfers</span>
                    </span>
                    <span className="inline-flex items-center gap-xs">
                      <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                        tour
                      </span>
                      <span className="font-label text-label-sm">Guided Tours</span>
                    </span>
                  </div>
                </div>
                <div className="pt-md border-t border-ice-border flex items-center justify-between gap-sm">
                  <div>
                    <p className="font-body text-body-sm text-muted-slate">Starting from</p>
                    <p className="font-headline text-title-lg text-deep-slate tabular-nums">
                      {formatPrice(pkg.priceThb)}
                    </p>
                  </div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center gap-xs px-md py-sm rounded-full bg-sunset-coral text-deep-slate hover:bg-sunset-coral-hover transition-colors duration-state-change shrink-0"
                  >
                    <span className="font-label text-label-md">View Itinerary &amp; Book</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function PackagesPage() {
  return (
    <Suspense fallback={<PackagesSkeleton />}>
      <PackagesCatalogContent />
    </Suspense>
  );
}
