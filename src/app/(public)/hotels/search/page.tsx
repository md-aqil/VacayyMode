"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, createScope, spring } from "animejs";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { SearchSkeleton } from "@/components/ui";
import { HERO_IMAGES, HOTELS } from "@/lib/mock-data";
import type { MealPlanCode } from "@/types/storefront";

function HotelSearchContent() {
  const searchParams = useSearchParams();
  const { formatPrice, favorites, toggleFavorite } = useStorefront();

  const initialDest = searchParams.get("dest") || "Bangkok, Thailand";
  const initialDates = searchParams.get("dates") || "14 Jan – 19 Jan (5 Nights)";
  const initialGuests = searchParams.get("guests") || "1 Room • 2 Adults";

  const [destInput, setDestInput] = useState(initialDest);
  const [datesInput, setDatesInput] = useState(initialDates);
  const [guestsInput, setGuestsInput] = useState(initialGuests);
  const [appliedDest, setAppliedDest] = useState(initialDest);

  const [nameFilter, setNameFilter] = useState("");
  const [maxPriceThb, setMaxPriceThb] = useState(35000);
  const [selectedStars, setSelectedStars] = useState<number[]>([5]);
  const [selectedMeals, setSelectedMeals] = useState<MealPlanCode[]>([]);
  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"recommended" | "price-asc" | "price-desc" | "stars">("recommended");

  const [mapOpen, setMapOpen] = useState(false);
  const [landmarksModalOpen, setLandmarksModalOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    searchParams.get("state") === "expired" ? 0 : 19 * 60 + 45
  );
  const pageRootRef = useRef<HTMLDivElement | null>(null);
  const filterScopeRef = useRef<ReturnType<typeof createScope> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scope = createScope({ root: pageRootRef }).add((self) => {
      self?.add("pulseCount", () => {
        animate(".results-count-badge", {
          scale: [1.14, 1],
          duration: 420,
          ease: spring({ bounce: 0.45, duration: 420 }),
        });
      });
    });
    filterScopeRef.current = scope;
    return () => {
      scope.revert();
      filterScopeRef.current = null;
    };
  }, []);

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

  const toggleStar = (star: number) => {
    setSelectedStars((prev) => (prev.includes(star) ? prev.filter((s) => s !== star) : [...prev, star]));
  };

  const toggleMeal = (meal: MealPlanCode) => {
    setSelectedMeals((prev) => (prev.includes(meal) ? prev.filter((m) => m !== meal) : [...prev, meal]));
  };

  const toggleZone = (zone: string) => {
    setSelectedZones((prev) => (prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]));
  };

  const resetAllFilters = () => {
    setNameFilter("");
    setMaxPriceThb(35000);
    setSelectedStars([]);
    setSelectedMeals([]);
    setSelectedZones([]);
    setFreeCancelOnly(false);
  };

  const filteredHotels = useMemo(() => {
    const destClean = appliedDest.split(",")[0].trim().toLowerCase();
    const filtered = HOTELS.filter((h) => {
      const destMatches =
        !destClean ||
        destClean === "thailand" ||
        h.destination.toLowerCase().includes(destClean) ||
        h.name.toLowerCase().includes(destClean) ||
        h.zone.toLowerCase().includes(destClean);

      const nameMatches = !nameFilter.trim() || h.name.toLowerCase().includes(nameFilter.toLowerCase());
      const priceMatches = h.nightlyThb <= maxPriceThb;
      const starMatches = selectedStars.length === 0 || selectedStars.includes(h.stars);
      const mealMatches =
        selectedMeals.length === 0 || selectedMeals.some((m) => h.mealPlans.includes(m));
      const zoneMatches = selectedZones.length === 0 || selectedZones.includes(h.zone);
      const cancelMatches = !freeCancelOnly || h.freeCancellation;

      return (
        (destMatches || HOTELS.length > 0) &&
        nameMatches &&
        priceMatches &&
        starMatches &&
        mealMatches &&
        zoneMatches &&
        cancelMatches
      );
    });

    const destPreferred = filtered.sort((a, b) => {
      const aMatch = destClean && a.destination.toLowerCase().includes(destClean) ? 1 : 0;
      const bMatch = destClean && b.destination.toLowerCase().includes(destClean) ? 1 : 0;
      if (sortBy === "price-asc") return a.nightlyThb - b.nightlyThb;
      if (sortBy === "price-desc") return b.nightlyThb - a.nightlyThb;
      if (sortBy === "stars") return b.stars - a.stars || b.reviewScore - a.reviewScore;
      return bMatch - aMatch || (b.recommended ? 1 : 0) - (a.recommended ? 1 : 0);
    });

    return destPreferred;
  }, [appliedDest, nameFilter, maxPriceThb, selectedStars, selectedMeals, selectedZones, freeCancelOnly, sortBy]);

  useEffect(() => {
    filterScopeRef.current?.methods.pulseCount?.();
  }, [filteredHotels.length]);

  const activeFilterCount =
    (nameFilter.trim() ? 1 : 0) +
    (maxPriceThb < 35000 ? 1 : 0) +
    selectedStars.length +
    selectedMeals.length +
    selectedZones.length +
    (freeCancelOnly ? 1 : 0);

  const ratePercent = Math.round(((maxPriceThb - 2500) / (35000 - 2500)) * 100);

  const stickySubBar = (
    <div className="frosted-bar border-b border-ice-border text-deep-slate">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setAppliedDest(destInput);
        }}
        className="w-full editorial-container mx-auto py-sm grid grid-cols-1 md:grid-cols-12 gap-sm items-center"
      >
        <div className="md:col-span-4 flex items-center gap-sm px-md py-xs rounded-full bg-canvas border border-ice-border">
          <span className="material-symbols-outlined text-deep-ocean-teal text-title-md" aria-hidden="true">
            location_on
          </span>
          <div className="flex-1 min-w-0">
            <label htmlFor="mod-dest" className="sr-only">
              Destination
            </label>
            <input
              id="mod-dest"
              type="text"
              value={destInput}
              onChange={(e) => setDestInput(e.target.value)}
              className="w-full p-0 border-0 bg-transparent font-body text-body-md text-deep-slate focus:ring-0"
            />
          </div>
        </div>

        <div className="md:col-span-3 flex items-center gap-sm px-md py-xs rounded-full bg-canvas border border-ice-border">
          <span className="material-symbols-outlined text-deep-ocean-teal text-title-md" aria-hidden="true">
            calendar_month
          </span>
          <div className="flex-1 min-w-0">
            <label htmlFor="mod-dates" className="sr-only">
              Check-in and Check-out
            </label>
            <input
              id="mod-dates"
              type="text"
              value={datesInput}
              onChange={(e) => setDatesInput(e.target.value)}
              className="w-full p-0 border-0 bg-transparent font-body text-body-md text-deep-slate focus:ring-0"
            />
          </div>
        </div>

        <div className="md:col-span-3 flex items-center gap-sm px-md py-xs rounded-full bg-canvas border border-ice-border">
          <span className="material-symbols-outlined text-deep-ocean-teal text-title-md" aria-hidden="true">
            group
          </span>
          <div className="flex-1 min-w-0">
            <label htmlFor="mod-guests" className="sr-only">
              Rooms and Guests
            </label>
            <input
              id="mod-guests"
              type="text"
              value={guestsInput}
              onChange={(e) => setGuestsInput(e.target.value)}
              className="w-full p-0 border-0 bg-transparent font-body text-body-md text-deep-slate focus:ring-0"
            />
          </div>
        </div>

        <div className="md:col-span-2">
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full inline-flex items-center justify-center gap-xs px-md py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-sm transition-colors duration-state-change"
          >
            <span className="font-label text-label-md">Update Search</span>
          </motion.button>
        </div>
      </form>
    </div>
  );

  return (
    <div ref={pageRootRef} className="min-h-screen flex flex-col">
      <Header variant="sticky" subBar={stickySubBar} />

      <main id="results" className="flex-1 w-full editorial-container mx-auto py-xl flex flex-col gap-lg">
        {/* 2. UTILITY, COUNTDOWN & MAP CONTROLS BAR */}
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-md">
          <div className="flex flex-col gap-xs">
            <div className="flex items-center gap-sm text-muted-slate">
              <Link href="/" className="inline-flex items-center gap-xs text-deep-ocean-teal hover:underline">
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_back
                </span>
                <span className="font-label text-label-md">Back to Home</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-body text-body-sm">Thailand</span>
              <span aria-hidden="true">/</span>
              <span className="font-body text-body-sm text-deep-slate">{appliedDest.split(",")[0]}</span>
            </div>

            <div className="flex flex-wrap items-center gap-sm">
              <h1 className="font-headline text-headline-md text-deep-slate flex items-center gap-sm flex-wrap">
                <span>{appliedDest}:</span>
                <span className="results-count-badge inline-flex items-center px-3 py-0.5 rounded-full bg-surface-tint text-deep-ocean-teal text-title-md tabular-nums">
                  {filteredHotels.length} curated properties
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-xs">
                <AnimatePresence>
                  {selectedStars.map((star) => (
                    <motion.button
                      key={`chip-star-${star}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleStar(star)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-tint text-on-surface-tint border border-ice-border hover:border-deep-ocean-teal/40 transition-colors"
                    >
                      <span className="font-label text-label-sm">{star}★</span>
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        close
                      </span>
                    </motion.button>
                  ))}
                  {selectedMeals.map((meal) => (
                    <motion.button
                      key={`chip-meal-${meal}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleMeal(meal)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-tint text-on-surface-tint border border-ice-border hover:border-deep-ocean-teal/40 transition-colors"
                    >
                      <span className="font-label text-label-sm">{meal}</span>
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        close
                      </span>
                    </motion.button>
                  ))}
                  {selectedZones.map((zone) => (
                    <motion.button
                      key={`chip-zone-${zone}`}
                      type="button"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => toggleZone(zone)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface-tint text-on-surface-tint border border-ice-border hover:border-deep-ocean-teal/40 transition-colors"
                    >
                      <span className="font-label text-label-sm">{zone}</span>
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        close
                      </span>
                    </motion.button>
                  ))}
                  {freeCancelOnly && (
                    <motion.button
                      key="chip-cancel"
                      type="button"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setFreeCancelOnly(false)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-tint text-on-emerald-tint"
                    >
                      <span className="font-label text-label-sm">Free Cancellation</span>
                      <span className="material-symbols-outlined text-[13px]" aria-hidden="true">
                        close
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
                {activeFilterCount > 0 && (
                  <button type="button" onClick={resetAllFilters} className="text-deep-ocean-teal hover:underline px-xs">
                    <span className="font-label text-label-sm">Clear all</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-sm">
            <div
              role="status"
              className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-amber-tint text-on-amber-tint border border-warm-amber"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                schedule
              </span>
              <span className="font-label text-label-md tabular-nums">
                Session Expires in <strong>{formatTimer(secondsLeft)}</strong>
              </span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setMapOpen((prev) => !prev)}
              className={
                mapOpen
                  ? "inline-flex items-center gap-xs px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary transition-colors duration-state-change"
                  : "inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface border border-ice-border text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
              }
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                map
              </span>
              <span className="font-label text-label-md">{mapOpen ? "Hide Map" : "View on Map"}</span>
            </motion.button>

            <div className="relative">
              <label htmlFor="sort-select" className="sr-only">
                Sort properties
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-none rounded-full bg-surface border border-ice-border pl-4 pr-9 py-1.5 font-label text-label-md text-deep-slate focus:ring-2 focus:ring-deep-ocean-teal cursor-pointer"
              >
                <option value="recommended">Sort: Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="stars">Star Rating</option>
              </select>
              <span
                className="material-symbols-outlined text-[18px] text-slate-600 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                expand_more
              </span>
            </div>
          </div>
        </section>

        {/* 3. TWO-COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
          {/* LEFT FILTER SIDEBAR */}
          <aside className="lg:col-span-3 bg-surface rounded-xl border border-ice-border shadow-ocean p-md flex flex-col gap-lg">
            {/* Mini Map Preview */}
            <div className="relative rounded-lg overflow-hidden border border-ice-border h-32 bg-surface-tint group">
              <img
                src={HERO_IMAGES.bangkokMap}
                alt="Map preview"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-midnight-lagoon/15">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setMapOpen(true)}
                  className="inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface/95 backdrop-blur-sm text-deep-ocean-teal shadow-md hover:bg-surface transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-body-md text-[#FF5A36]" aria-hidden="true">
                    pin_drop
                  </span>
                  <span className="font-label text-label-md">Show on Map</span>
                </motion.button>
              </div>
            </div>

            <div className="flex items-center justify-between border-b border-ice-border pb-sm">
              <div className="flex items-center gap-2">
                <h2 className="font-title text-title-md text-deep-slate">Filter Results</h2>
                <AnimatePresence>
                  {activeFilterCount > 0 && (
                    <motion.span
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.5, opacity: 0 }}
                      className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-deep-ocean-teal text-white font-label text-[11px] tabular-nums"
                    >
                      {activeFilterCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={resetAllFilters}
                className="text-deep-ocean-teal hover:underline"
              >
                <span className="font-label text-label-md">Reset All</span>
              </motion.button>
            </div>

            <div className="flex flex-col gap-xs">
              <label htmlFor="hotel-name-filter" className="font-label text-label-md text-deep-slate">
                Search by Hotel Name
              </label>
              <div className="flex items-center gap-xs px-sm py-1.5 rounded-lg bg-canvas border border-ice-border focus-within:border-deep-ocean-teal focus-within:bg-white transition-colors">
                <span className="material-symbols-outlined text-muted-slate text-body-md" aria-hidden="true">
                  search
                </span>
                <input
                  id="hotel-name-filter"
                  type="text"
                  value={nameFilter}
                  onChange={(e) => setNameFilter(e.target.value)}
                  placeholder="e.g. Mandarin Oriental"
                  className="w-full p-0 border-0 bg-transparent font-body text-body-sm text-deep-slate focus:ring-0"
                />
                {nameFilter && (
                  <button
                    type="button"
                    aria-label="Clear hotel filter"
                    onClick={() => setNameFilter("")}
                    className="text-muted-slate hover:text-deep-slate"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-sm border-t border-ice-border pt-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-deep-slate">Max Nightly Rate</span>
                <span className="px-2 py-0.5 rounded-full bg-surface-tint font-label text-label-sm text-deep-ocean-teal tabular-nums">
                  {formatPrice(maxPriceThb)}
                </span>
              </div>
              <input
                type="range"
                min={2500}
                max={35000}
                step={500}
                value={maxPriceThb}
                onChange={(e) => setMaxPriceThb(Number(e.target.value))}
                aria-label="Maximum nightly price"
                style={{
                  background: `linear-gradient(to right, #004668 ${ratePercent}%, #E2E8F0 ${ratePercent}%)`,
                }}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer accent-[#FF5A36]"
              />
              <div className="flex justify-between font-body text-[11px] text-muted-slate tabular-nums">
                <span>{formatPrice(2500)}</span>
                <span>{formatPrice(35000)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-xs border-t border-ice-border pt-md">
              <span className="font-label text-label-md text-deep-slate mb-xs">Star Rating</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { star: 5, label: "5★ Luxury", count: 18 },
                  { star: 4, label: "4★ Boutique", count: 21 },
                  { star: 3, label: "3★ Comfort", count: 9 },
                ].map((row) => {
                  const active = selectedStars.includes(row.star);
                  return (
                    <motion.button
                      key={row.star}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleStar(row.star)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-colors ${
                        active
                          ? "bg-surface-tint/80 border-deep-ocean-teal/40 text-deep-ocean-teal"
                          : "bg-canvas/60 border-ice-border text-deep-slate hover:bg-canvas"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center justify-center w-4 h-4 rounded text-[12px] ${
                            active ? "bg-deep-ocean-teal text-white" : "border border-slate-300 bg-white"
                          }`}
                        >
                          {active && "✓"}
                        </span>
                        <span className="font-body font-medium text-body-sm">{row.label}</span>
                      </span>
                      <span className="text-[12px] text-muted-slate tabular-nums">{row.count}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-xs border-t border-ice-border pt-md">
              <span className="font-label text-label-md text-deep-slate mb-xs">Meal Plans</span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { code: "RO", label: "Room Only" },
                    { code: "BB", label: "Breakfast" },
                    { code: "HB", label: "Half Board" },
                    { code: "FB", label: "Full Board" },
                  ] as { code: MealPlanCode; label: string }[]
                ).map((m) => {
                  const active = selectedMeals.includes(m.code);
                  return (
                    <motion.button
                      key={m.code}
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleMeal(m.code)}
                      className={`px-2.5 py-2 rounded-lg border text-left transition-colors ${
                        active
                          ? "bg-deep-ocean-teal border-deep-ocean-teal text-white shadow-sm"
                          : "bg-canvas/60 border-ice-border text-deep-slate hover:bg-surface-tint/40"
                      }`}
                    >
                      <span className="block font-label text-[11px] opacity-85">{m.code}</span>
                      <span className="block font-body text-[12px] font-medium truncate">{m.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-xs border-t border-ice-border pt-md">
              <span className="font-label text-label-md text-deep-slate mb-xs">Location Zones</span>
              <div className="flex flex-col gap-1.5">
                {["Chao Phraya Riverside", "Wong Amat Beach", "Patong Bay"].map((zone) => {
                  const active = selectedZones.includes(zone);
                  return (
                    <motion.button
                      key={zone}
                      type="button"
                      whileTap={{ scale: 0.97 }}
                      onClick={() => toggleZone(zone)}
                      className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg border text-left transition-colors ${
                        active
                          ? "bg-surface-tint/80 border-deep-ocean-teal/40 text-deep-ocean-teal"
                          : "bg-canvas/60 border-ice-border text-deep-slate hover:bg-canvas"
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-[16px]"
                        aria-hidden="true"
                      >
                        {active ? "check_box" : "check_box_outline_blank"}
                      </span>
                      <span className="font-body text-body-sm truncate">{zone}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-sm border-t border-ice-border pt-md">
              <span className="font-label text-label-md text-deep-slate">Flexibility &amp; Landmarks</span>
              <button
                type="button"
                role="switch"
                aria-checked={freeCancelOnly}
                onClick={() => setFreeCancelOnly((prev) => !prev)}
                className="flex items-center justify-between gap-2 w-full text-left py-1"
              >
                <span className="font-body text-body-sm text-deep-slate">Free Cancellation Only</span>
                <span
                  className={`relative inline-flex items-center w-10 h-6 rounded-full p-0.5 transition-colors ${
                    freeCancelOnly ? "bg-emerald-green justify-end" : "bg-slate-200 justify-start"
                  }`}
                >
                  <motion.span
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                    className="w-5 h-5 rounded-full bg-white shadow-sm"
                  />
                </span>
              </button>
              <button
                type="button"
                onClick={() => setLandmarksModalOpen(true)}
                className="text-left text-deep-ocean-teal hover:underline"
              >
                <span className="font-label text-label-sm">View All Landmarks →</span>
              </button>
            </div>
          </aside>

          {/* RIGHT RESULTS FEED (+ OPTIONAL SPLIT MAP) */}
          <div
            className={
              mapOpen
                ? "lg:col-span-9 grid grid-cols-1 lg:grid-cols-12 gap-lg items-start"
                : "lg:col-span-9 grid grid-cols-1 gap-lg"
            }
          >
            <div className={mapOpen ? "lg:col-span-7 flex flex-col gap-lg" : "flex flex-col gap-lg"}>
              {filteredHotels.length === 0 ? (
                <div className="bg-surface rounded-md border border-ice-border p-2xl text-center flex flex-col items-center gap-md">
                  <span className="material-symbols-outlined text-headline-lg text-muted-slate" aria-hidden="true">
                    hotel
                  </span>
                  <h2 className="font-title text-title-lg text-deep-slate">No matching properties</h2>
                  <p className="font-body text-body-md text-muted-slate">
                    Try adjusting your price cap, star ratings, or zone filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetAllFilters}
                    className="px-lg py-sm rounded-full bg-deep-ocean-teal text-on-primary"
                  >
                    <span className="font-label text-label-md">Reset Filters</span>
                  </button>
                </div>
              ) : (
                filteredHotels.map((hotel, idx) => (
                  <motion.article
                    key={hotel.code}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ layout: { type: "spring", stiffness: 260, damping: 24 }, duration: 0.3, delay: idx * 0.04 }}
                    className={
                      hotel.recommended
                        ? "bg-surface rounded-xl border-2 border-deep-ocean-teal shadow-ocean overflow-hidden grid grid-cols-1 md:grid-cols-12"
                        : "bg-surface rounded-xl border border-ice-border shadow-sm hover:shadow-ocean transition-shadow overflow-hidden grid grid-cols-1 md:grid-cols-12"
                    }
                  >
                    <div className="md:col-span-4 relative min-h-[220px]">
                      <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover" />
                      {hotel.recommended && (
                        <span className="absolute top-sm left-sm inline-flex items-center px-sm py-xs rounded-full bg-deep-ocean-teal text-on-primary">
                          <span className="font-label text-label-sm">Recommended for You</span>
                        </span>
                      )}
                      <button
                        type="button"
                        aria-label={`Save ${hotel.name}`}
                        onClick={() => toggleFavorite(hotel.code)}
                        className="absolute top-sm right-sm inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface text-sunset-coral-hover"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          style={favorites.includes(hotel.code) ? { fontVariationSettings: "'FILL' 1" } : undefined}
                          aria-hidden="true"
                        >
                          {favorites.includes(hotel.code) ? "favorite" : "favorite_border"}
                        </span>
                      </button>
                    </div>

                    <div className="md:col-span-5 p-lg flex flex-col justify-between gap-sm">
                      <div className="flex flex-col gap-xs">
                        <div className="flex items-center gap-sm">
                          <span className="inline-flex items-center px-sm py-xs rounded-full bg-amber-tint text-on-amber-tint">
                            <span className="font-label text-label-sm">{hotel.starBadge}</span>
                          </span>
                          <span className="font-body text-body-sm text-muted-slate">
                            {hotel.reviewScore}/5 • {hotel.reviewCount.toLocaleString()} reviews
                          </span>
                        </div>
                        <h2 className="font-title text-title-lg text-deep-slate">{hotel.name}</h2>
                        <p className="font-body text-body-sm text-muted-slate flex items-center gap-xs">
                          <span className="material-symbols-outlined text-body-sm text-deep-ocean-teal" aria-hidden="true">
                            location_on
                          </span>
                          <span>{hotel.address}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-xs pt-sm">
                        {hotel.freeCancellation ? (
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                              check_circle
                            </span>
                            <span className="font-label text-label-sm">Free Cancellation</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-crimson-tint text-on-crimson-tint">
                            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                              block
                            </span>
                            <span className="font-label text-label-sm">Non-Refundable</span>
                          </span>
                        )}
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-surface-tint text-on-surface-tint">
                          <span className="font-label text-label-sm">{hotel.highlightTags[1] || "Instant Rate"}</span>
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-3 p-lg bg-canvas border-t md:border-t-0 md:border-l border-ice-border flex flex-col justify-between items-end text-right gap-md">
                      <div>
                        <span className="font-body text-body-sm text-muted-slate block">5 nights, 2 adults</span>
                        <span className="font-headline text-headline-sm text-deep-slate tabular-nums">
                          {formatPrice(hotel.nightlyThb)}
                        </span>
                        <span className="font-body text-body-sm text-muted-slate block">per night</span>
                        <span className="font-label text-label-md text-deep-ocean-teal tabular-nums block mt-xs">
                          Total Stay: {formatPrice(hotel.totalStayThb)}
                        </span>
                        <span className="font-body text-body-sm text-muted-slate block">Includes taxes &amp; charges</span>
                      </div>
                      <Link
                        href={`/hotels/${hotel.code}`}
                        className="w-full inline-flex items-center justify-center gap-xs px-md py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-md transition-colors duration-state-change"
                      >
                        <span className="font-label text-label-md">See Availability →</span>
                      </Link>
                    </div>
                  </motion.article>
                ))
              )}
            </div>

            <AnimatePresence>
              {mapOpen && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                  className="lg:col-span-5 bg-surface rounded-md border border-ice-border overflow-hidden shadow-ocean sticky top-36 min-h-[520px] relative"
                >
                  <img
                    src={HERO_IMAGES.bangkokMap}
                    alt="Interactive Thailand hotels map"
                    className="w-full h-full object-cover min-h-[520px]"
                  />
                  <div className="absolute top-md left-md right-md flex items-center justify-between bg-surface/95 rounded-full px-md py-xs shadow-md border border-ice-border">
                    <span className="font-label text-label-md text-deep-slate">
                      Showing {filteredHotels.length} properties
                    </span>
                    <button type="button" onClick={() => setMapOpen(false)} className="text-deep-ocean-teal hover:underline">
                      <span className="font-label text-label-sm">Close Map</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <Footer />

      {/* LANDMARKS MODAL */}
      {landmarksModalOpen && (
        <div className="fixed inset-0 z-50 bg-midnight-lagoon/70 flex items-center justify-center p-lg">
          <div className="bg-surface rounded-xl border border-ice-border shadow-ocean max-w-md w-full p-xl flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-deep-slate">Nearby Thailand Landmarks</h2>
              <button
                type="button"
                onClick={() => setLandmarksModalOpen(false)}
                className="w-8 h-8 rounded-full bg-canvas flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>
            <ul className="flex flex-col gap-sm">
              {[
                "ICONSIAM Riverside • 0.8 km",
                "Asiatique Riverfront • 1.4 km",
                "Grand Palace & Wat Pho • 3.2 km",
                "Wat Arun Temple of Dawn • 3.6 km",
                "Patong Bay Beachfront • 0.4 km",
              ].map((lm) => (
                <li key={lm} className="p-sm rounded-sm bg-canvas border border-ice-border font-body text-body-md text-deep-slate">
                  {lm}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* SESSION EXPIRED MODAL */}
      {secondsLeft <= 0 && (
        <div className="fixed inset-0 z-50 bg-midnight-lagoon/70 flex items-center justify-center p-lg">
          <div className="bg-surface rounded-xl border border-ice-border shadow-ocean max-w-md w-full p-xl text-center flex flex-col items-center gap-md">
            <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-tint text-on-amber-tint">
              <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                schedule
              </span>
            </span>
            <h2 className="font-headline text-headline-sm text-deep-slate">Your Search Session Expired</h2>
            <p className="font-body text-body-md text-muted-slate">
              Live hotel rates are held for 20 minutes. Refresh your search to lock the latest availability and prices.
            </p>
            <button
              type="button"
              onClick={() => setSecondsLeft(19 * 60 + 45)}
              className="w-full px-lg py-md rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-deep-slate transition-colors duration-state-change"
            >
              <span className="font-label text-label-lg">Refresh Search for Latest Prices</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HotelSearchPage() {
  return (
    <Suspense fallback={<SearchSkeleton />}>
      <HotelSearchContent />
    </Suspense>
  );
}
