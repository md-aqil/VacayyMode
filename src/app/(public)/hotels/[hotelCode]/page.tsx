"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { HotelDetailSkeleton, StateModal, StatePanel } from "@/components/ui";
import { SPRING_DRAWER, modalCardVariants } from "@/lib/motion";
import { HERO_IMAGES, HOTELS } from "@/lib/mock-data";
import type { HotelRoomOption, MealPlanCode } from "@/types/storefront";

function HotelDetailContent() {
  const params = useParams<{ hotelCode: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    formatPrice,
    quoteItems,
    addQuoteItem,
    clearQuotes,
    quoteDrawerOpen,
    setQuoteDrawerOpen,
    setCheckoutDraft,
  } = useStorefront();

  const hotel = HOTELS.find((h) => h.code === params.hotelCode);
  const demoState = searchParams.get("state");

  const [activePlan, setActivePlan] = useState<"ALL" | MealPlanCode>("ALL");
  const [freeCancelOnly, setFreeCancelOnly] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [quoteEmail, setQuoteEmail] = useState("");
  const [quoteFeedback, setQuoteFeedback] = useState<string | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(demoState === "expired" ? 0 : 19 * 60 + 30);

  useEffect(() => {
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!hotel) {
    return (
      <div className="min-h-screen flex flex-col bg-canvas">
        <Header />
        <main className="flex-1 w-full editorial-container mx-auto py-2xl flex items-center justify-center">
          <StatePanel
            icon="domain_disabled"
            eyebrow="Property Unavailable"
            title={`We couldn’t find property "${params.hotelCode}"`}
            description="This hotel code may have been retired or the supplier feed is no longer active. Browse available Thailand luxury hotels for live rates."
            tone="teal"
            primaryAction={{ label: "Browse Live Hotels", href: "/hotels/search", icon: "hotel" }}
            secondaryAction={{ label: "Back to Homepage", href: "/", icon: "home" }}
          />
        </main>
        <Footer />
      </div>
    );
  }

  const isSoldOut = demoState === "soldout" || hotel.rooms.length === 0;

  const formatTimer = (sec: number) => {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const filteredRooms = isSoldOut
    ? []
    : hotel.rooms.filter((room) => {
        const planMatch = activePlan === "ALL" || room.mealPlan === activePlan;
        const cancelMatch = !freeCancelOnly || room.refundable;
        return planMatch && cancelMatch;
      });

  const quoteTotalThb = quoteItems.reduce((sum, item) => sum + item.priceThb, 0);

  const handleBookRoom = (room: HotelRoomOption) => {
    const baseFare = Math.round(room.totalThb * 0.885);
    const taxes = room.totalThb - baseFare;
    setCheckoutDraft({
      type: "HOTEL",
      title: hotel.name,
      subtitle: `${room.name} • ${room.mealPlanLabel}`,
      dates: "14 Jan – 19 Jan 2026 (5 Nights)",
      checkIn: "14 Jan 2026 (15:00)",
      checkOut: "19 Jan 2026 (12:00)",
      guestsSummary: `1 Room, ${room.maxOccupancy}`,
      cancellationNote: room.cancellationNote,
      baseFareThb: baseFare,
      taxesThb: taxes,
      image: room.image,
    });
    router.push("/checkout");
  };

  const stickyUtilityBar = (
    <div className="frosted-bar border-b border-ice-border text-deep-slate">
      <div className="w-full editorial-container mx-auto py-sm flex flex-wrap items-center justify-between gap-md">
        <div className="flex flex-wrap items-center gap-md">
          <Link href="/hotels/search" className="inline-flex items-center gap-xs text-deep-ocean-teal hover:underline">
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span className="font-label text-label-md">Back to Search Results</span>
          </Link>
          <span className="hidden sm:inline text-ice-border">|</span>
          <span className="font-body text-body-sm text-muted-slate">
            14 Jan – 19 Jan (5 Nights) • 1 Room, 2 Adults
          </span>
        </div>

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
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Header variant="sticky" subBar={stickyUtilityBar} />

      <main className="flex-1 w-full editorial-container mx-auto py-xl flex flex-col gap-2xl">
        {/* 2. PROPERTY HERO & 5-PHOTO BENTO GALLERY */}
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-md">
            <div className="flex flex-col gap-xs">
              <div className="flex flex-wrap items-center gap-sm">
                <span className="inline-flex items-center px-sm py-xs rounded-full bg-amber-tint text-on-amber-tint">
                  <span className="font-label text-label-sm">{hotel.starBadge}</span>
                </span>
                <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    verified
                  </span>
                  <span className="font-label text-label-sm">
                    TripAdvisor {hotel.reviewScore}/5 • {hotel.reviewCount.toLocaleString()} reviews
                  </span>
                </span>
              </div>

              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-slate">
                {hotel.name}
              </h1>

              <div className="flex flex-wrap items-center gap-md text-muted-slate">
                <span className="inline-flex items-center gap-xs">
                  <span className="material-symbols-outlined text-deep-ocean-teal text-body-md" aria-hidden="true">
                    location_on
                  </span>
                  <span className="font-body text-body-md">{hotel.address}</span>
                </span>
                <button type="button" onClick={() => setMapModalOpen(true)} className="text-deep-ocean-teal hover:underline">
                  <span className="font-label text-label-md">Show on map</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-xs pt-xs">
                {hotel.landmarks.map((lm) => (
                  <span key={lm} className="px-sm py-xs rounded-full bg-surface border border-ice-border text-muted-slate">
                    <span className="font-body text-body-sm">{lm}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-sm shrink-0">
              <button
                type="button"
                onClick={() => setQuoteDrawerOpen(true)}
                className="inline-flex items-center gap-sm px-lg py-sm rounded-full bg-surface border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  request_quote
                </span>
                <span className="font-label text-label-lg">Quotation Drawer ({quoteItems.length})</span>
              </button>
            </div>
          </div>

          {/* Asymmetric 5-Photo Rounded Bento Gallery */}
          <div className="relative grid grid-cols-1 md:grid-cols-12 gap-sm rounded-xl overflow-hidden shadow-ocean">
            <div className="md:col-span-6 h-72 md:h-96 overflow-hidden">
              <img src={hotel.images[0]} alt={hotel.name} className="w-full h-full object-cover" />
            </div>
            <div className="md:col-span-3 grid grid-rows-2 gap-sm h-72 md:h-96">
              <div className="overflow-hidden">
                <img src={hotel.images[1] || hotel.images[0]} alt="Hotel room view" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden">
                <img src={hotel.images[2] || hotel.images[0]} alt="Dining terrace" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="md:col-span-3 grid grid-rows-2 gap-sm h-72 md:h-96">
              <div className="overflow-hidden">
                <img src={hotel.images[3] || hotel.images[0]} alt="Suite living room" className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden relative">
                <img src={hotel.images[4] || hotel.images[0]} alt="Twilight river view" className="w-full h-full object-cover" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-md right-md inline-flex items-center gap-xs px-md py-xs rounded-full bg-surface text-deep-slate shadow-md hover:bg-surface-tint transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                photo_library
              </span>
              <span className="font-label text-label-md">See all 24 photos</span>
            </button>
          </div>
        </section>

        {/* 3. SELECT YOUR ROOM SECTION WITH MEAL PLAN FILTERS */}
        <section className="flex flex-col gap-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h2 className="font-headline text-headline-md text-deep-slate">Select Your Room</h2>
              <p className="font-body text-body-md text-muted-slate">
                All rates include 10% service charge &amp; 7% Thai VAT for 5 nights.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-sm bg-surface p-xs rounded-full border border-ice-border shadow-sm">
              <span className="font-body text-body-sm text-deep-slate px-md">14 Jan – 19 Jan • 2 Adults</span>
              <button
                type="button"
                onClick={() => setSecondsLeft(19 * 60 + 30)}
                className="px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon transition-colors duration-state-change"
              >
                <span className="font-label text-label-sm">Recalculate Rooms</span>
              </button>
            </div>
          </div>

          {/* Meal Plan Filter Pills + Free Cancellation Switch */}
          <div className="flex flex-wrap items-center justify-between gap-md">
            <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Meal plan filters">
              {(
                [
                  { code: "ALL", label: "All Plans" },
                  { code: "RO", label: "Room Only (RO)" },
                  { code: "BB", label: "Bed & Breakfast (BB)" },
                  { code: "HB", label: "Half Board (HB)" },
                  { code: "FB", label: "Full Board (FB)" },
                ] as { code: "ALL" | MealPlanCode; label: string }[]
              ).map((pill) => (
                <button
                  key={pill.code}
                  type="button"
                  onClick={() => setActivePlan(pill.code)}
                  className={
                    activePlan === pill.code
                      ? "px-md py-xs rounded-full bg-deep-ocean-teal text-on-primary"
                      : "px-md py-xs rounded-full bg-surface border border-ice-border text-deep-slate hover:bg-surface-tint"
                  }
                >
                  <span className="font-label text-label-md">{pill.label}</span>
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-sm cursor-pointer">
              <input
                type="checkbox"
                checked={freeCancelOnly}
                onChange={(e) => setFreeCancelOnly(e.target.checked)}
                className="rounded border-ice-border text-emerald-green focus:ring-emerald-green"
              />
              <span className="font-label text-label-md text-deep-slate">Free Cancellation Only</span>
            </label>
          </div>

          <div className="flex flex-col gap-md">
            {isSoldOut ? (
              <StatePanel
                icon="event_busy"
                eyebrow="Sold Out For Selected Dates"
                title={`All rooms at ${hotel.name} are sold out (14 Jan – 19 Jan).`}
                description="High-season occupancy has exhausted live allotments for these exact dates. Shift your check-in by 1–2 days or browse comparable luxury properties nearby."
                tone="amber"
                compact
                primaryAction={{
                  label: "Explore Similar Hotels",
                  href: `/hotels/search?dest=${encodeURIComponent(hotel.destination)}`,
                  icon: "hotel",
                }}
                secondaryAction={{
                  label: "Check Live Availability",
                  href: `/hotels/${hotel.code}`,
                  icon: "refresh",
                }}
              />
            ) : filteredRooms.length === 0 ? (
              <StatePanel
                icon="filter_alt_off"
                eyebrow="No Matching Rooms"
                title="No room categories match your active filters."
                description="Reset Meal Plan or Free Cancellation filters to view all currently bookable rooms at this property."
                tone="teal"
                compact
                primaryAction={{
                  label: "Show All Rooms",
                  onClick: () => {
                    setActivePlan("ALL");
                    setFreeCancelOnly(false);
                  },
                  icon: "restart_alt",
                }}
              />
            ) : (
              filteredRooms.map((room) => (
                <article
                  key={room.id}
                  className="bg-surface rounded-lg border border-ice-border shadow-sm overflow-hidden grid grid-cols-1 md:grid-cols-12"
                >
                  <div className="md:col-span-3 min-h-[180px]">
                    <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="md:col-span-5 p-lg flex flex-col justify-between gap-sm">
                    <div>
                      <h3 className="font-title text-title-lg text-deep-slate">{room.name}</h3>
                      <p className="font-body text-body-sm text-muted-slate mt-xs">{room.specs}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-sm">
                      <span className="inline-flex items-center gap-xs text-muted-slate">
                        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                          group
                        </span>
                        <span className="font-body text-body-sm">{room.maxOccupancy}</span>
                      </span>
                      <span className="px-sm py-xs rounded-full bg-surface-tint text-on-surface-tint">
                        <span className="font-label text-label-sm">{room.mealPlanLabel}</span>
                      </span>
                      {room.refundable ? (
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint">
                          <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                            check_circle
                          </span>
                          <span className="font-label text-label-sm">{room.cancellationNote}</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-crimson-tint text-on-crimson-tint">
                          <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                            block
                          </span>
                          <span className="font-label text-label-sm">{room.cancellationNote}</span>
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="md:col-span-4 p-lg bg-canvas border-t md:border-t-0 md:border-l border-ice-border flex flex-col justify-between items-end text-right gap-md">
                    <div>
                      <span className="font-body text-body-sm text-muted-slate line-through tabular-nums">
                        {formatPrice(room.rackTotalThb)}
                      </span>
                      <span className="block font-headline text-headline-sm text-deep-slate tabular-nums">
                        {formatPrice(room.totalThb)}
                      </span>
                      <span className="font-body text-body-sm text-muted-slate">
                        Total for 5 nights • Taxes included
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-end gap-sm w-full">
                      <button
                        type="button"
                        onClick={() =>
                          addQuoteItem({
                            id: room.id,
                            hotelCode: hotel.code,
                            hotelName: hotel.name,
                            roomName: `${room.name} (${room.mealPlan})`,
                            nights: 5,
                            refundable: room.refundable,
                            priceThb: room.totalThb,
                          })
                        }
                        className="px-md py-sm rounded-full bg-surface border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
                      >
                        <span className="font-label text-label-md">Add to Quote</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBookRoom(room)}
                        className="px-lg py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-deep-slate shadow-md transition-colors duration-state-change"
                      >
                        <span className="font-label text-label-md">Book Now →</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </div>
        </section>

        {/* 4. PROPERTY OVERVIEW & CATEGORIZED FACILITIES GRID */}
        <section className="flex flex-col gap-lg">
          <div>
            <h2 className="font-headline text-headline-md text-deep-slate">Property Overview &amp; Facilities</h2>
            <p className="font-body text-body-md text-muted-slate max-w-prose mt-xs">{hotel.description}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
            {[
              { icon: "wifi", title: "Internet", text: "High-speed fiber Wi-Fi in all suites and poolside cabanas." },
              { icon: "restaurant", title: "Dining & Bars", text: "SEEN Restaurant & Sky Bar, Skyline All-Day Dining, The Pantry." },
              { icon: "pool", title: "Wellness & Pool", text: "28m rooftop infinity pool, AvaniSpa, 24-hour AvaniFit studio." },
              { icon: "directions_boat", title: "Getting Around", text: "Private express shuttle boat to Saphan Taksin BTS every 20 mins." },
              { icon: "verified_user", title: "Cleanliness & Safety", text: "SHA Extra Plus certified, 24h security & contactless check-in." },
              { icon: "concierge", title: "Services", text: "24h concierge, airport limousine, valet parking, luggage storage." },
            ].map((item) => (
              <div key={item.title} className="bg-surface rounded-md border border-ice-border p-md flex flex-col gap-xs">
                <div className="flex items-center gap-xs text-deep-ocean-teal">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h3 className="font-title text-title-md text-deep-slate">{item.title}</h3>
                </div>
                <p className="font-body text-body-sm text-muted-slate">{item.text}</p>
              </div>
            ))}

            <div className="bg-surface rounded-md border border-ice-border p-md flex flex-col gap-xs sm:col-span-2">
              <div className="flex items-center gap-xs text-deep-ocean-teal">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  translate
                </span>
                <h3 className="font-title text-title-md text-deep-slate">Languages Spoken</h3>
              </div>
              <p className="font-body text-body-sm text-muted-slate">
                Thai, English, Mandarin Chinese, Japanese, French, and German.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* 5. SLIDE-OVER QUOTATION DRAWER (SHEET) */}
      <AnimatePresence>
        {quoteDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-midnight-lagoon/60 backdrop-blur-sm flex justify-end"
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={SPRING_DRAWER}
              className="bg-surface w-full max-w-md min-h-screen p-xl shadow-ocean flex flex-col justify-between gap-lg overflow-y-auto"
            >
            <div className="flex flex-col gap-md">
              <div className="flex items-center justify-between border-b border-ice-border pb-md">
                <div>
                  <h2 className="font-headline text-headline-sm text-deep-slate">Quotation Builder</h2>
                  <p className="font-body text-body-sm text-muted-slate">
                    {hotel.name} • 14–19 Jan (2 Adults)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuoteDrawerOpen(false)}
                  aria-label="Close quotation drawer"
                  className="w-9 h-9 rounded-full bg-canvas text-deep-slate flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <div className="flex flex-col gap-sm">
                {quoteItems.length === 0 ? (
                  <p className="font-body text-body-sm text-muted-slate">No rooms in quotation yet.</p>
                ) : (
                  quoteItems.map((q) => (
                    <div
                      key={q.id}
                      className="p-md rounded-md bg-canvas border border-ice-border flex items-center justify-between gap-sm"
                    >
                      <div>
                        <p className="font-label text-label-md text-deep-slate">{q.roomName}</p>
                        <p className="font-body text-body-sm text-muted-slate">
                          {q.nights} Nights • {q.refundable ? "Free Cancellation" : "Non-Refundable"}
                        </p>
                      </div>
                      <span className="font-headline text-label-lg text-deep-slate tabular-nums">
                        {formatPrice(q.priceThb)}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="flex flex-col gap-md border-t border-ice-border pt-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-lg text-muted-slate">Total Quoted Fare</span>
                <span className="font-headline text-headline-sm text-deep-ocean-teal tabular-nums">
                  {formatPrice(quoteTotalThb)}
                </span>
              </div>

              <div>
                <label htmlFor="quote-email" className="block font-label text-label-sm text-deep-slate mb-xs">
                  Recipient / Client Email
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={quoteEmail}
                  onChange={(e) => setQuoteEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full rounded-full border border-ice-border px-md py-sm font-body text-body-md text-deep-slate"
                />
              </div>

              {quoteFeedback && (
                <p className="font-body text-body-sm text-on-emerald-tint bg-emerald-tint px-md py-xs rounded-sm">
                  {quoteFeedback}
                </p>
              )}

              <button
                type="button"
                onClick={() =>
                  setQuoteFeedback(
                    `Formatted quotation sent to ${quoteEmail || "client@company.com"}!`
                  )
                }
                className="w-full py-sm rounded-full bg-deep-ocean-teal hover:bg-midnight-lagoon text-on-primary transition-colors duration-state-change"
              >
                <span className="font-label text-label-lg">Send Quote via Email / PDF</span>
              </button>

              <div className="grid grid-cols-2 gap-sm">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-sm rounded-full bg-surface border border-ice-border text-deep-ocean-teal hover:bg-surface-tint"
                >
                  <span className="font-label text-label-md">Download Quote PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearQuotes();
                    setQuoteFeedback(null);
                  }}
                  className="py-sm rounded-full bg-crimson-tint text-on-crimson-tint"
                >
                  <span className="font-label text-label-md">Clear Quotation</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* PHOTO LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-midnight-lagoon/90 backdrop-blur-sm flex items-center justify-center p-lg"
          >
            <motion.div
              variants={modalCardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-surface rounded-xl max-w-4xl w-full p-lg flex flex-col gap-md"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-title text-title-lg text-deep-slate">{hotel.name} — Photo Gallery</h2>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close gallery"
                  className="w-9 h-9 rounded-full bg-canvas text-deep-slate flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-sm max-h-[70vh] overflow-y-auto">
                {hotel.images.map((img, i) => (
                  <img key={i} src={img} alt={`${hotel.name} ${i + 1}`} className="w-full h-64 object-cover rounded-lg" />
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAP MODAL */}
      {mapModalOpen && (
        <div className="fixed inset-0 z-50 bg-midnight-lagoon/75 flex items-center justify-center p-lg">
          <div className="bg-surface rounded-xl max-w-2xl w-full p-lg flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-lg text-deep-slate">{hotel.name} — Location</h2>
              <button
                type="button"
                onClick={() => setMapModalOpen(false)}
                className="w-9 h-9 rounded-full bg-canvas flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-title-md">close</span>
              </button>
            </div>
            <img src={HERO_IMAGES.bangkokMap} alt="Hotel location map" className="w-full h-80 object-cover rounded-lg" />
            <p className="font-body text-body-md text-muted-slate">{hotel.address}</p>
          </div>
        </div>
      )}
      {/* SESSION EXPIRED LOCKOUT MODAL */}
      <StateModal open={secondsLeft <= 0}>
        <div className="text-center flex flex-col items-center gap-md">
          <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-tint text-on-amber-tint">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              schedule
            </span>
          </span>
          <h2 className="font-headline text-headline-sm text-deep-slate">Room Rate Hold Expired</h2>
          <p className="font-body text-body-md text-muted-slate">
            Live Hotelbeds rates at {hotel.name} are held for 20 minutes. Re-run CheckRate now before proceeding to
            checkout.
          </p>
          <div className="w-full flex flex-col sm:flex-row gap-sm pt-xs">
            <button
              type="button"
              onClick={() => {
                setSecondsLeft(19 * 60 + 30);
                if (demoState === "expired") router.replace(`/hotels/${hotel.code}`);
              }}
              className="flex-1 px-lg py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white font-label text-label-md transition-colors"
            >
              Refresh Live Room Rates
            </button>
            <Link
              href="/hotels/search"
              className="flex-1 px-lg py-sm rounded-full border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint font-label text-label-md text-center transition-colors"
            >
              Back to Search
            </Link>
          </div>
        </div>
      </StateModal>
    </div>
  );
}

export default function HotelDetailPage() {
  return (
    <Suspense fallback={<HotelDetailSkeleton />}>
      <HotelDetailContent />
    </Suspense>
  );
}
