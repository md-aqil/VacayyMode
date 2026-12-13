"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { animate, createScope, createTimeline, onScroll, splitText, spring, stagger, svg } from "animejs";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { SPRING_TAB, VIEWPORT_ONCE, modalCardVariants } from "@/lib/motion";
import { DESTINATIONS, HERO_IMAGES, HOTELS, PACKAGES } from "@/lib/mock-data";

const CAROUSEL_HOTELS = [
  HOTELS[1], // Avani+ Riverside Bangkok
  HOTELS[3], // Centara Grand Mirage
  HOTELS[4], // Amari Phuket
  HOTELS[0], // Mandarin Oriental Bangkok
];

type CarouselHotel = (typeof HOTELS)[number];

const CAROUSEL_SPRING = {
  type: "spring" as const,
  stiffness: 210,
  damping: 22,
  mass: 0.95,
};

const MOBILE_SLIDE_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 56 : -56, scale: 0.96 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -56 : 56, scale: 0.96 }),
};

const DEST_GRID_VARIANTS = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.06,
    },
  },
};

const DEST_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 46, scale: 0.91, rotate: -1.4 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: {
      opacity: { duration: 0.42, ease: "easeOut" as const },
      y: { type: "spring" as const, stiffness: 145, damping: 15, mass: 1.05 },
      scale: { type: "spring" as const, stiffness: 150, damping: 15, mass: 1.0 },
      rotate: { type: "spring" as const, stiffness: 140, damping: 16, mass: 1.0 },
    },
  },
};

function formatShortDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function getCarouselOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

function getSlotMotionProps(offset: number, direction: number) {
  if (offset === 0) {
    return { x: "0%", y: -6, scale: 1.05, rotateY: 0, opacity: 1, zIndex: 30 };
  }
  if (offset === -1) {
    return { x: "-96%", y: 8, scale: 0.9, rotateY: 8, opacity: 0.94, zIndex: 20 };
  }
  if (offset === 1) {
    return { x: "96%", y: 8, scale: 0.9, rotateY: -8, opacity: 0.94, zIndex: 20 };
  }
  return {
    x: direction >= 0 ? "-32%" : "32%",
    y: 22,
    scale: 0.72,
    rotateY: 0,
    opacity: 0,
    zIndex: 5,
  };
}

interface HotelSlideCardProps {
  hotel: CarouselHotel;
  isActive: boolean;
  isFavorite: boolean;
  formattedPrice: string;
  onToggleFavorite: (code: string) => void;
  onActivate?: () => void;
}

function HotelSlideCard({
  hotel,
  isActive,
  isFavorite,
  formattedPrice,
  onToggleFavorite,
  onActivate,
}: HotelSlideCardProps) {
  return (
    <article
      onClick={!isActive ? onActivate : undefined}
      className={`bg-surface rounded-xl border overflow-hidden flex flex-col select-none transition-shadow duration-300 ${
        isActive
          ? "border-ice-border shadow-ocean-lg"
          : "border-ice-border/80 shadow-ocean cursor-pointer"
      }`}
    >
      <div className={`relative overflow-hidden ${isActive ? "h-56" : "h-48"}`}>
        <img
          src={hotel.images[0]}
          alt={hotel.name}
          draggable={false}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            isActive ? "group-hover:scale-105" : ""
          }`}
        />
        <span className="absolute top-sm left-sm inline-flex items-center px-sm py-xs rounded-full bg-amber-tint text-on-amber-tint">
          <span className="font-label text-label-sm">
            {hotel.stars}★{isActive ? " Featured" : ""}
          </span>
        </span>
        <button
          type="button"
          aria-label={`Save ${hotel.name}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(hotel.code);
          }}
          className={`absolute top-sm right-sm inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface transition-transform hover:scale-110 ${
            isActive ? "text-sunset-coral-hover" : "text-deep-ocean-teal"
          }`}
        >
          <span
            className="material-symbols-outlined text-body-lg"
            style={isFavorite ? { fontVariationSettings: "'FILL' 1" } : undefined}
            aria-hidden="true"
          >
            {isFavorite ? "favorite" : "favorite_border"}
          </span>
        </button>
      </div>

      <div className={`${isActive ? "p-lg" : "p-md"} flex flex-col gap-sm`}>
        <div>
          <h3
            className={`font-title text-deep-slate truncate ${
              isActive ? "text-title-lg" : "text-title-md"
            }`}
          >
            {hotel.name}
          </h3>
          <p className="font-body text-body-sm text-muted-slate flex items-center gap-xs">
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              location_on
            </span>
            <span className="truncate">
              {hotel.zone}, {hotel.destination}
            </span>
          </p>
        </div>

        {isActive && hotel.freeCancellation && (
          <span className="inline-flex items-center gap-xs px-sm py-xs rounded-full bg-emerald-tint text-on-emerald-tint self-start">
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              check
            </span>
            <span className="font-label text-label-sm">Free Cancellation</span>
          </span>
        )}

        {isActive ? (
          <div className="pt-md border-t border-ice-border flex flex-col items-stretch gap-sm">
            <div className="flex items-baseline justify-between gap-sm">
              <span className="font-headline text-headline-sm text-deep-slate tabular-nums">
                {formattedPrice}
              </span>
              <span className="font-body text-body-sm text-muted-slate">Per Night</span>
            </div>
            <Link
              href={`/hotels/${hotel.code}`}
              className="w-full inline-flex items-center justify-center gap-xs px-md py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-md transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">Book Now →</span>
            </Link>
          </div>
        ) : (
          <div className="pt-sm border-t border-ice-border flex items-center justify-between gap-sm">
            <div>
              <span className="font-headline text-title-md text-deep-slate tabular-nums">
                {formattedPrice}
              </span>
              <span className="block font-body text-body-sm text-muted-slate">Per Night</span>
            </div>
            <Link
              href={`/hotels/${hotel.code}`}
              onClick={(e) => e.stopPropagation()}
              className="px-md py-xs rounded-full bg-deep-ocean-teal hover:bg-midnight-lagoon text-on-primary transition-colors duration-state-change"
            >
              <span className="font-label text-label-md">View</span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}

export default function HomePage() {
  const router = useRouter();
  const { formatPrice, favorites, toggleFavorite } = useStorefront();
  const pageRootRef = useRef<HTMLDivElement | null>(null);
  const animeScopeRef = useRef<ReturnType<typeof createScope> | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [heroVideoReady, setHeroVideoReady] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.("change", onChange);

    const videoEl = heroVideoRef.current;
    if (videoEl && !mq.matches) {
      if (videoEl.readyState >= 3 && !videoEl.paused) {
        setHeroVideoReady(true);
      } else {
        videoEl.play().catch(() => {});
      }
    }

    return () => mq.removeEventListener?.("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroBgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const heroBgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  const [searchMode, setSearchMode] = useState<"hotels" | "packages">("hotels");
  const searchPillRef = useRef<HTMLDivElement | null>(null);
  const [destMenuOpen, setDestMenuOpen] = useState(false);
  const [pkgDestMenuOpen, setPkgDestMenuOpen] = useState(false);
  const [hotelDest, setHotelDest] = useState("");
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [roomsCount, setRoomsCount] = useState(1);
  const [adultsCount, setAdultsCount] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);

  const [pkgRegion, setPkgRegion] = useState("");
  const [pkgDuration, setPkgDuration] = useState("4-5");
  const [pkgTravelers, setPkgTravelers] = useState("2 Travelers");

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (searchPillRef.current && !searchPillRef.current.contains(e.target as Node)) {
        setDestMenuOpen(false);
        setPkgDestMenuOpen(false);
        setGuestMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDestMenuOpen(false);
        setPkgDestMenuOpen(false);
        setGuestMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const [activeIndex, setActiveIndex] = useState(1);
  const [slideDirection, setSlideDirection] = useState(1);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [activePkgIndex, setActivePkgIndex] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const featuredPackage = PACKAGES[activePkgIndex] ?? PACKAGES[0];

  const stepCarousel = (delta: number) => {
    setSlideDirection(delta >= 0 ? 1 : -1);
    setActiveIndex((prev) => (prev + delta + CAROUSEL_HOTELS.length) % CAROUSEL_HOTELS.length);
  };

  const selectCarouselIndex = (targetIdx: number) => {
    if (targetIdx === activeIndex) return;
    const offset = getCarouselOffset(targetIdx, activeIndex, CAROUSEL_HOTELS.length);
    setSlideDirection(offset >= 0 ? 1 : -1);
    setActiveIndex(targetIdx);
  };

  useEffect(() => {
    if (carouselPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveIndex((prev) => (prev + 1) % CAROUSEL_HOTELS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const handleHotelSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const datesSummary =
      checkInDate && checkOutDate
        ? `${checkInDate} — ${checkOutDate}`
        : "14 Jan — 19 Jan (5 Nights)";
    const guestsSummary = `${roomsCount} ${roomsCount === 1 ? "Room" : "Rooms"} • ${adultsCount} Adults${
      childrenCount > 0 ? ` • ${childrenCount} Children` : ""
    }`;
    const params = new URLSearchParams({
      dest: hotelDest.trim() || "Phuket",
      dates: datesSummary,
      guests: guestsSummary,
    });
    router.push(`/hotels/search?${params.toString()}`);
  };

  const handlePackageSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      dest: pkgRegion.trim() || "Phuket & Andaman Islands",
      duration: pkgDuration,
      travelers: pkgTravelers,
    });
    router.push(`/packages?${params.toString()}`);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let revertLine1: (() => void) | undefined;
    let revertLine2: (() => void) | undefined;

    const scope = createScope({ root: pageRootRef }).add((self) => {
      const line1Split = splitText(".hero-title-line1", {
        words: { wrap: "clip" },
        chars: true,
      });
      const line2Split = splitText(".hero-title-script", {
        words: { wrap: "clip" },
      });
      revertLine1 = () => line1Split.revert();
      revertLine2 = () => line2Split.revert();

      const timeline = createTimeline({
        defaults: { ease: "outExpo" },
      })
        .add(".hero-eyebrow-rule", {
          scaleX: [0, 1],
          duration: 380,
        })
        .add(
          ".hero-eyebrow-text",
          {
            opacity: [0, 1],
            x: [-8, 0],
            duration: 380,
            ease: "outCubic",
          },
          "-=260"
        )
        .add(
          line1Split.chars,
          {
            y: ["110%", "0%"],
            opacity: [0, 1],
            duration: 520,
            delay: stagger(14, { from: "first" }),
          },
          "-=240"
        )
        .add(
          line2Split.words,
          {
            y: ["105%", "0%"],
            rotate: [3, 0],
            opacity: [0, 1],
            duration: 560,
            ease: spring({ bounce: 0.32, duration: 560 }),
            delay: stagger(75),
          },
          "-=340"
        );

      const heroSwooshPaths = svg.createDrawable(".hero-title-swoosh");
      if (heroSwooshPaths.length > 0) {
        timeline.add(
          heroSwooshPaths,
          {
            draw: ["0 0", "0 1"],
            duration: 480,
            ease: "outQuart",
          },
          "-=320"
        );
      }

      timeline
        .add(
          ".hero-subtitle",
          {
            opacity: [0, 1],
            y: [12, 0],
            duration: 420,
            ease: "outCubic",
          },
          "-=340"
        )
        .add(
          ".hero-cta-item",
          {
            opacity: [0, 1],
            y: [12, 0],
            scale: [0.95, 1],
            duration: 440,
            ease: spring({ bounce: 0.3, duration: 460 }),
            delay: stagger(70),
          },
          "-=300"
        );

      animate(".trust-icon", {
        scale: [0.65, 1],
        rotate: [-12, 0],
        opacity: [0, 1],
        delay: stagger(85),
        duration: 650,
        ease: spring({ bounce: 0.42, duration: 680 }),
        autoplay: onScroll({
          target: ".trust-strip-grid",
          enter: "bottom top+=80",
        }),
      });

      const templePaths = svg.createDrawable(".temple-outline-path");
      if (templePaths.length > 0) {
        animate(templePaths, {
          draw: ["0 0", "0 1"],
          duration: 1400,
          delay: stagger(200),
          ease: "inOutSine",
          autoplay: onScroll({
            target: "#featured-hotels",
            enter: "bottom top+=120",
          }),
        });
      }

      const pkgFlightPaths = svg.createDrawable(".pkg-flight-path");
      if (pkgFlightPaths.length > 0) {
        animate(pkgFlightPaths, {
          draw: ["0 0", "0 1"],
          duration: 1800,
          ease: "inOutQuad",
          autoplay: onScroll({
            target: "#holiday-packages",
            enter: "bottom top+=100",
          }),
        });
      }

      animate(".vibe-pulse-ring", {
        scale: [1, 1.85],
        opacity: [0.55, 0],
        duration: 2400,
        delay: stagger(950),
        loop: true,
        ease: "outQuad",
      });

      self?.add("bouncePlayBadge", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          scale: [1, 1.22, 1],
          rotate: [0, -8, 0],
          duration: 520,
          ease: spring({ bounce: 0.45, duration: 520 }),
        });
      });

      self?.add("nudgeSearchIcon", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          rotate: [0, -14, 10, 0],
          scale: [1, 1.18, 1],
          duration: 520,
          ease: "outElastic(1, .6)",
        });
      });

      self?.add("nudgeDestArrow", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          x: [0, 4, 0],
          rotate: [0, -24, 0],
          scale: [1, 1.12, 1],
          duration: 480,
          ease: spring({ bounce: 0.45, duration: 480 }),
        });
      });

      self?.add("pulseFilterField", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          scale: [0.97, 1.02, 1],
          duration: 420,
          ease: spring({ bounce: 0.4, duration: 420 }),
        });
      });

      self?.add("pulsePackagePrice", () => {
        animate(".pkg-price-readout", {
          scale: [1.14, 1],
          y: [-3, 0],
          duration: 480,
          ease: spring({ bounce: 0.45, duration: 480 }),
        });
      });
    });

    animeScopeRef.current = scope;
    return () => {
      revertLine1?.();
      revertLine2?.();
      scope.revert();
      animeScopeRef.current = null;
    };
  }, []);

  return (
    <div ref={pageRootRef} id="top" className="min-h-screen flex flex-col">
      {/* HERO SECTION + FLOATING TRANSPARENT GLASS PILL NAVBAR */}
      <section
        ref={heroRef}
        className="relative z-30 w-full min-h-[780px] lg:min-h-[840px] flex flex-col justify-between pb-10 overflow-x-clip"
      >
        <div className="absolute inset-0 overflow-hidden bg-[#012E42]">
          <motion.div
            style={{ y: heroBgY, scale: heroBgScale }}
            className="relative w-full h-full will-change-transform"
          >
            {/* Static high-speed LCP fallback image shown immediately */}
            <img
              src="/hero.webp"
              alt="Floating tropical Thailand islands resort overlooking emerald ocean"
              className="w-full h-full object-cover object-center"
            />
            {/* Ambient living background video preloaded and crossfaded once first frames play */}
            {!prefersReducedMotion && (
              <video
                ref={heroVideoRef}
                src="/hero.mp4"
                poster="/hero.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onPlaying={() => setHeroVideoReady(true)}
                onError={() => setHeroVideoReady(false)}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-[1200ms] ease-out pointer-events-none ${
                  heroVideoReady ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#012E42]/80 via-[#03425B]/40 via-45% to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#01293B]/35 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Header variant="floating" />
        </motion.div>

        {/* HERO EDITORIAL MAGAZINE LOCKUP */}
        <div className="relative z-20 w-full editorial-container mx-auto pt-6 pb-4 flex items-center">
          <div className="max-w-[780px] pl-3 sm:pl-8 lg:pl-14 flex flex-col items-start text-left">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <span
                className="hero-eyebrow-rule block w-10 h-[2px] bg-[#FF5A36] origin-left rounded-full"
                aria-hidden="true"
              />
              <span className="hero-eyebrow-text font-label text-[11px] sm:text-[12px] tracking-[0.26em] uppercase text-[#BFE3EA] font-semibold">
                Thailand Collection • Curated Escapes
              </span>
            </div>

            <h1 className="text-white select-none">
              <span className="hero-title-line1 block font-display font-bold text-[#FAFDFE] text-[44px] sm:text-[62px] lg:text-[74px] xl:text-[82px] leading-[1.02] tracking-[-0.025em] drop-shadow-[0_4px_18px_rgba(1,46,66,0.35)] lg:whitespace-nowrap">
                Thailand, A World Of
              </span>
              <span className="relative inline-block pl-6 sm:pl-14 lg:pl-20 -mt-1 sm:-mt-2">
                <span className="hero-title-script block font-script font-bold text-[#FF6240] text-[68px] sm:text-[90px] lg:text-[108px] xl:text-[118px] leading-[1.04] pb-3.5 drop-shadow-[0_6px_24px_rgba(1,30,45,0.45)] origin-left">
                  Your Own.
                </span>
                <svg
                  className="hidden sm:block absolute left-6 sm:left-14 lg:left-20 right-2 bottom-0.5 h-3.5 text-[#FF7A59]/85 pointer-events-none"
                  viewBox="0 0 360 14"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    className="hero-title-swoosh"
                    d="M4 10 Q 130 2, 245 7 T 356 4"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <div className="hero-subtitle mt-3 sm:mt-4 ml-1 pl-4 border-l-2 border-[#FF5A36]/80 max-w-[440px]">
              <p className="font-body text-[15px] sm:text-[16px] leading-[1.55] text-white/95 drop-shadow-sm">
                Discover extraordinary stays, unforgettable journeys and handpicked experiences.
              </p>
              <span className="block mt-1.5 font-label text-[11px] uppercase tracking-[0.2em] text-[#BFE3EA]/80">
                07°53&apos;N • Andaman &amp; Chao Phraya
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-7">
              <motion.a
                href="#featured-hotels"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="hero-cta-item inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#FF5A36] hover:bg-[#E64825] text-white font-body font-medium text-[14px] shadow-[0_10px_25px_-5px_rgba(255,90,54,0.5)] transition-colors duration-state-change"
              >
                Explore Thailand
              </motion.a>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onMouseEnter={(e) =>
                  animeScopeRef.current?.methods.bouncePlayBadge(
                    e.currentTarget.querySelector(".hero-play-badge")
                  )
                }
                onClick={() => setVideoModalOpen(true)}
                className="hero-cta-item inline-flex items-center gap-2.5 pl-3 pr-6 py-2.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white font-body font-medium text-[14px] transition-colors duration-state-change"
              >
                <span className="hero-play-badge inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[#004668]">
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                    aria-hidden="true"
                  >
                    play_arrow
                  </span>
                </span>
                <span>Watch Video</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Exact Bottom Floating Folder-Tab Search Pill */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-30 w-full editorial-container mx-auto"
        >
          <div ref={searchPillRef} className="max-w-[980px] mx-auto">
            {/* Attached Folder Tabs with shared layoutId morph */}
            <div role="tablist" aria-label="Search mode" className="flex items-end">
              <button
                role="tab"
                type="button"
                aria-selected={searchMode === "hotels"}
                onClick={() => {
                  setSearchMode("hotels");
                  setPkgDestMenuOpen(false);
                }}
                className="relative inline-flex items-center gap-2 px-7 py-3 rounded-t-[20px] font-body font-medium text-[15px] transition-colors duration-state-change"
              >
                {searchMode === "hotels" ? (
                  <motion.span
                    layoutId="heroSearchTab"
                    transition={SPRING_TAB}
                    className="absolute inset-0 rounded-t-[20px] bg-white z-0"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-t-[20px] bg-[#BFE3EA]/75 hover:bg-[#BFE3EA]/90 backdrop-blur-md transition-colors z-0" />
                )}
                <span
                  className={`relative z-10 material-symbols-outlined text-[18px] ${
                    searchMode === "hotels" ? "text-[#FF5A36]" : "text-[#004668]"
                  }`}
                  aria-hidden="true"
                >
                  hotel
                </span>
                <span className={`relative z-10 ${searchMode === "hotels" ? "text-[#0F172A] font-semibold" : "text-[#0F172A]/80"}`}>
                  Hotels
                </span>
              </button>

              <button
                role="tab"
                type="button"
                aria-selected={searchMode === "packages"}
                onClick={() => {
                  setSearchMode("packages");
                  setDestMenuOpen(false);
                  setGuestMenuOpen(false);
                }}
                className="relative -ml-1 inline-flex items-center gap-2 px-7 py-3 rounded-t-[20px] font-body font-medium text-[15px] transition-colors duration-state-change"
              >
                {searchMode === "packages" ? (
                  <motion.span
                    layoutId="heroSearchTab"
                    transition={SPRING_TAB}
                    className="absolute inset-0 rounded-t-[20px] bg-white z-0"
                  />
                ) : (
                  <span className="absolute inset-0 rounded-t-[20px] bg-[#BFE3EA]/75 hover:bg-[#BFE3EA]/90 backdrop-blur-md transition-colors z-0" />
                )}
                <span
                  className={`relative z-10 material-symbols-outlined text-[18px] ${
                    searchMode === "packages" ? "text-[#FF5A36]" : "text-[#004668]"
                  }`}
                  aria-hidden="true"
                >
                  luggage
                </span>
                <span className={`relative z-10 ${searchMode === "packages" ? "text-[#0F172A] font-semibold" : "text-[#0F172A]/80"}`}>
                  Holiday Packages
                </span>
              </button>
            </div>

            <AnimatePresence mode="wait">
              {searchMode === "hotels" ? (
                <motion.div
                  key="hotels-panel"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-20 bg-white rounded-b-[32px] rounded-tr-[32px] rounded-tl-none px-3.5 py-2.5 shadow-[0_24px_60px_-12px_rgba(0,30,50,0.35)] border border-white/80"
                >
                  <form
                    onSubmit={handleHotelSearch}
                    className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1"
                  >
                    {/* Destination with Frosted Quick-Pick Popover */}
                    <div className="relative flex-[1.55] min-w-0">
                      <div
                        className={`filter-dest-cell flex items-center gap-2.5 px-3.5 py-2 rounded-2xl transition-colors cursor-text ${
                          destMenuOpen ? "bg-sky-50/80 ring-1 ring-[#004668]/20" : "hover:bg-slate-50/90"
                        }`}
                        onClick={() => {
                          setDestMenuOpen(true);
                          setGuestMenuOpen(false);
                        }}
                      >
                        <span
                          className="material-symbols-outlined text-[20px] text-[#FF5A36] shrink-0"
                          aria-hidden="true"
                        >
                          location_on
                        </span>
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor="hotel-dest"
                            className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1"
                          >
                            Destination
                          </label>
                          <input
                            id="hotel-dest"
                            type="text"
                            value={hotelDest}
                            onFocus={() => {
                              setDestMenuOpen(true);
                              setGuestMenuOpen(false);
                            }}
                            onChange={(e) => {
                              setHotelDest(e.target.value);
                              setDestMenuOpen(true);
                            }}
                            placeholder="Where are you going?"
                            className="w-full min-w-0 p-0 border-0 bg-transparent font-body font-medium text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:ring-0"
                          />
                        </div>
                        <AnimatePresence>
                          {hotelDest && (
                            <motion.button
                              type="button"
                              aria-label="Clear destination"
                              initial={{ opacity: 0, scale: 0.7 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.7 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setHotelDest("");
                              }}
                              className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 shrink-0"
                            >
                              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                                close
                              </span>
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>

                      <AnimatePresence>
                        {destMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 320, damping: 24 }}
                            className="absolute top-full mt-3 left-0 w-72 sm:w-80 rounded-2xl bg-white/95 backdrop-blur-xl border border-ice-border shadow-ocean-lg p-2.5 z-50"
                          >
                            <p className="px-2.5 py-1 font-label text-[11px] uppercase tracking-wider text-slate-400">
                              Curated Thailand Hubs
                            </p>
                            <div className="flex flex-col gap-1 mt-1 max-h-64 overflow-y-auto">
                              {DESTINATIONS.filter(
                                (d) =>
                                  !hotelDest.trim() ||
                                  d.name.toLowerCase().includes(hotelDest.trim().toLowerCase()) ||
                                  d.tagline.toLowerCase().includes(hotelDest.trim().toLowerCase())
                              ).map((d) => {
                                const selected = hotelDest.trim().toLowerCase() === d.name.toLowerCase();
                                return (
                                  <motion.button
                                    key={d.slug}
                                    type="button"
                                    whileHover={{ x: 3 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => {
                                      setHotelDest(d.name);
                                      setDestMenuOpen(false);
                                      animeScopeRef.current?.methods.pulseFilterField(
                                        searchPillRef.current?.querySelector(".filter-dest-cell") ?? null
                                      );
                                    }}
                                    className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition-colors ${
                                      selected ? "bg-surface-tint text-deep-ocean-teal" : "hover:bg-slate-50"
                                    }`}
                                  >
                                    <img
                                      src={d.image}
                                      alt={d.name}
                                      className="w-10 h-10 rounded-lg object-cover shrink-0 border border-ice-border"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <span className="block font-body font-semibold text-[14px] text-deep-slate truncate">
                                        {d.name}
                                      </span>
                                      <span className="block font-body text-[12px] text-muted-slate truncate">
                                        Thailand • {d.tagline}
                                      </span>
                                    </div>
                                    {selected && (
                                      <span className="material-symbols-outlined text-[18px] text-[#FF5A36]" aria-hidden="true">
                                        check_circle
                                      </span>
                                    )}
                                  </motion.button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="hidden md:block w-px h-9 bg-slate-200/80 shrink-0" aria-hidden="true" />

                    {/* Interactive Formatted Date Cells */}
                    <div className="flex-[1.35] min-w-0 grid grid-cols-2 gap-1">
                      <label
                        htmlFor="hotel-checkin"
                        onClick={() => {
                          setDestMenuOpen(false);
                          setGuestMenuOpen(false);
                        }}
                        className="relative flex items-center gap-2 px-3 py-2 rounded-2xl hover:bg-slate-50/90 focus-within:bg-sky-50/70 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#004668] shrink-0" aria-hidden="true">
                          calendar_today
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1 whitespace-nowrap">
                            Check-in
                          </span>
                          <span
                            className={`block font-body text-[14px] whitespace-nowrap truncate ${
                              checkInDate ? "font-semibold text-[#0F172A]" : "font-medium text-slate-500"
                            }`}
                          >
                            {checkInDate ? formatShortDate(checkInDate) : "Add date"}
                          </span>
                        </div>
                        <input
                          id="hotel-checkin"
                          type="date"
                          value={checkInDate}
                          onChange={(e) => setCheckInDate(e.target.value)}
                          onClick={(e) => e.currentTarget.showPicker?.()}
                          aria-label="Check-in date"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </label>

                      <label
                        htmlFor="hotel-checkout"
                        onClick={() => {
                          setDestMenuOpen(false);
                          setGuestMenuOpen(false);
                        }}
                        className="relative flex items-center gap-2 px-3 py-2 rounded-2xl hover:bg-slate-50/90 focus-within:bg-sky-50/70 transition-colors cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#004668] shrink-0" aria-hidden="true">
                          event_available
                        </span>
                        <div className="min-w-0">
                          <span className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1 whitespace-nowrap">
                            Check-out
                          </span>
                          <span
                            className={`block font-body text-[14px] whitespace-nowrap truncate ${
                              checkOutDate ? "font-semibold text-[#0F172A]" : "font-medium text-slate-500"
                            }`}
                          >
                            {checkOutDate ? formatShortDate(checkOutDate) : "Add date"}
                          </span>
                        </div>
                        <input
                          id="hotel-checkout"
                          type="date"
                          min={checkInDate || undefined}
                          value={checkOutDate}
                          onChange={(e) => setCheckOutDate(e.target.value)}
                          onClick={(e) => e.currentTarget.showPicker?.()}
                          aria-label="Check-out date"
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                      </label>
                    </div>

                    <div className="hidden md:block w-px h-9 bg-slate-200/80 shrink-0" aria-hidden="true" />

                    {/* Rooms & Guests with Animated Rotating Chevron & Spring Stepper */}
                    <div className="relative flex-[1.05] min-w-0">
                      <button
                        type="button"
                        onClick={() => {
                          setGuestMenuOpen((prev) => !prev);
                          setDestMenuOpen(false);
                        }}
                        className={`filter-guest-cell w-full flex items-center gap-2.5 px-3.5 py-2 rounded-2xl text-left transition-colors ${
                          guestMenuOpen ? "bg-sky-50/80 ring-1 ring-[#004668]/20" : "hover:bg-slate-50/90"
                        }`}
                      >
                        <span className="material-symbols-outlined text-[20px] text-[#004668] shrink-0" aria-hidden="true">
                          group
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1">
                            Guests
                          </span>
                          <span className="block font-body font-medium text-[14px] text-[#0F172A] truncate">
                            {roomsCount} {roomsCount === 1 ? "Rm" : "Rms"}, {adultsCount + childrenCount} Guests
                          </span>
                        </div>
                        <motion.span
                          animate={{ rotate: guestMenuOpen ? 180 : 0 }}
                          transition={SPRING_TAB}
                          className="material-symbols-outlined text-[18px] text-slate-600 shrink-0"
                          aria-hidden="true"
                        >
                          expand_more
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {guestMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 320, damping: 24 }}
                            className="absolute top-full mt-3 right-0 w-72 rounded-2xl bg-white/95 backdrop-blur-xl border border-ice-border shadow-ocean-lg p-4 z-50 flex flex-col gap-3.5"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="block font-body text-[14px] font-semibold text-deep-slate">Rooms</span>
                                <span className="block font-body text-[11px] text-muted-slate">Up to 3 rooms</span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={roomsCount <= 1}
                                  onClick={() => setRoomsCount((r) => Math.max(1, r - 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  -
                                </motion.button>
                                <span className="w-5 text-center text-[14px] font-semibold tabular-nums">{roomsCount}</span>
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={roomsCount >= 3}
                                  onClick={() => setRoomsCount((r) => Math.min(3, r + 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  +
                                </motion.button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="block font-body text-[14px] font-semibold text-deep-slate">Adults</span>
                                <span className="block font-body text-[11px] text-muted-slate">Ages 13+</span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={adultsCount <= 1}
                                  onClick={() => setAdultsCount((a) => Math.max(1, a - 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  -
                                </motion.button>
                                <span className="w-5 text-center text-[14px] font-semibold tabular-nums">{adultsCount}</span>
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={adultsCount >= 6}
                                  onClick={() => setAdultsCount((a) => Math.min(6, a + 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  +
                                </motion.button>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div>
                                <span className="block font-body text-[14px] font-semibold text-deep-slate">Children</span>
                                <span className="block font-body text-[11px] text-muted-slate">Ages 0–12</span>
                              </div>
                              <div className="flex items-center gap-2.5">
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={childrenCount <= 0}
                                  onClick={() => setChildrenCount((c) => Math.max(0, c - 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  -
                                </motion.button>
                                <span className="w-5 text-center text-[14px] font-semibold tabular-nums">{childrenCount}</span>
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={childrenCount >= 2}
                                  onClick={() => setChildrenCount((c) => Math.min(2, c + 1))}
                                  className="w-8 h-8 rounded-full border border-ice-border flex items-center justify-center text-deep-ocean-teal hover:bg-surface-tint disabled:opacity-35 transition-colors"
                                >
                                  +
                                </motion.button>
                              </div>
                            </div>
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.97 }}
                              onClick={() => {
                                setGuestMenuOpen(false);
                                animeScopeRef.current?.methods.pulseFilterField(
                                  searchPillRef.current?.querySelector(".filter-guest-cell") ?? null
                                );
                              }}
                              className="w-full py-2 rounded-full bg-deep-ocean-teal hover:bg-midnight-lagoon text-white font-body text-[13px] font-medium transition-colors"
                            >
                              Apply Guests
                            </motion.button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={(e) =>
                        animeScopeRef.current?.methods.nudgeSearchIcon(
                          e.currentTarget.querySelector(".search-icon-glyph")
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5A36] hover:bg-[#E64825] text-white font-body font-medium text-[15px] shadow-[0_8px_20px_-4px_rgba(255,90,54,0.45)] transition-colors duration-state-change shrink-0"
                    >
                      <span>Search</span>
                      <span className="search-icon-glyph material-symbols-outlined text-[19px]" aria-hidden="true">
                        search
                      </span>
                    </motion.button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="packages-panel"
                  role="tabpanel"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="relative z-20 bg-white rounded-b-[32px] rounded-tr-[32px] rounded-tl-none px-3.5 py-2.5 shadow-[0_24px_60px_-12px_rgba(0,30,50,0.35)] border border-white/80"
                >
                  <form
                    onSubmit={handlePackageSearch}
                    className="flex flex-col md:flex-row md:items-center gap-2 md:gap-1"
                  >
                    <div className="relative flex-[1.5] min-w-0">
                      <div
                        className={`filter-pkg-cell flex items-center gap-2.5 px-3.5 py-2 rounded-2xl transition-colors cursor-text ${
                          pkgDestMenuOpen ? "bg-sky-50/80 ring-1 ring-[#004668]/20" : "hover:bg-slate-50/90"
                        }`}
                        onClick={() => setPkgDestMenuOpen(true)}
                      >
                        <span className="material-symbols-outlined text-[20px] text-[#FF5A36] shrink-0" aria-hidden="true">
                          explore
                        </span>
                        <div className="flex-1 min-w-0">
                          <label
                            htmlFor="pkg-region"
                            className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1"
                          >
                            Region
                          </label>
                          <input
                            id="pkg-region"
                            type="text"
                            value={pkgRegion}
                            onFocus={() => setPkgDestMenuOpen(true)}
                            onChange={(e) => setPkgRegion(e.target.value)}
                            placeholder="Phuket, Krabi, Samui..."
                            className="w-full min-w-0 p-0 border-0 bg-transparent font-body font-medium text-[14px] text-[#0F172A] placeholder:text-slate-400 focus:ring-0"
                          />
                        </div>
                      </div>

                      <AnimatePresence>
                        {pkgDestMenuOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -6, scale: 0.96 }}
                            transition={{ type: "spring", stiffness: 320, damping: 24 }}
                            className="absolute top-full mt-3 left-0 w-72 rounded-2xl bg-white/95 backdrop-blur-xl border border-ice-border shadow-ocean-lg p-2.5 z-50"
                          >
                            <p className="px-2.5 py-1 font-label text-[11px] uppercase tracking-wider text-slate-400">
                              Package Corridors
                            </p>
                            <div className="flex flex-col gap-1 mt-1">
                              {[
                                { label: "Phuket & Phi Phi Islands", img: "/images/dest-phuket.jpg" },
                                { label: "Bangkok & Koh Samui", img: "/images/dest-kohsamui.jpg" },
                                { label: "Krabi & Andaman Islands", img: "/images/dest-krabi.jpg" },
                                { label: "Grand Thailand Trail", img: "/images/dest-chiangmai.jpg" },
                              ].map((item) => (
                                <motion.button
                                  key={item.label}
                                  type="button"
                                  whileHover={{ x: 3 }}
                                  onClick={() => {
                                    setPkgRegion(item.label);
                                    setPkgDestMenuOpen(false);
                                    animeScopeRef.current?.methods.pulseFilterField(
                                      searchPillRef.current?.querySelector(".filter-pkg-cell") ?? null
                                    );
                                  }}
                                  className="w-full flex items-center gap-2.5 p-2 rounded-xl text-left hover:bg-slate-50 transition-colors"
                                >
                                  <img
                                    src={item.img}
                                    alt={item.label}
                                    className="w-9 h-9 rounded-lg object-cover shrink-0 border border-ice-border"
                                  />
                                  <span className="font-body font-medium text-[13px] text-deep-slate">{item.label}</span>
                                </motion.button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <div className="hidden md:block w-px h-9 bg-slate-200/80 shrink-0" aria-hidden="true" />

                    {/* Duration Quick-Pills */}
                    <div className="flex-[1.2] min-w-0 px-3 py-1.5">
                      <span className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1.5">
                        Duration
                      </span>
                      <div className="flex items-center gap-1.5">
                        {[
                          { val: "2-3", label: "2–3D" },
                          { val: "4-5", label: "4–5D" },
                          { val: "5-8", label: "5–8D" },
                          { val: "2-9", label: "All" },
                        ].map((opt) => {
                          const active = pkgDuration === opt.val;
                          return (
                            <motion.button
                              key={opt.val}
                              type="button"
                              whileTap={{ scale: 0.92 }}
                              onClick={() => setPkgDuration(opt.val)}
                              className={`relative px-2.5 py-1 rounded-full font-body text-[12px] font-medium transition-colors ${
                                active ? "text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="pkgDurationChip"
                                  transition={SPRING_TAB}
                                  className="absolute inset-0 rounded-full bg-[#004668] z-0"
                                />
                              )}
                              <span className="relative z-10">{opt.label}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="hidden md:block w-px h-9 bg-slate-200/80 shrink-0" aria-hidden="true" />

                    <div className="flex-1 min-w-0 px-3.5 py-2 rounded-2xl hover:bg-slate-50/90 focus-within:bg-sky-50/70 transition-colors flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-[#004668] shrink-0" aria-hidden="true">
                        group
                      </span>
                      <div className="flex-1 min-w-0">
                        <label
                          htmlFor="pkg-style"
                          className="block font-label text-[11px] uppercase tracking-wider text-slate-500 leading-none mb-1"
                        >
                          Travelers
                        </label>
                        <input
                          id="pkg-style"
                          type="text"
                          value={pkgTravelers}
                          onChange={(e) => setPkgTravelers(e.target.value)}
                          className="w-full p-0 border-0 bg-transparent font-body font-medium text-[14px] text-[#0F172A] focus:ring-0"
                        />
                      </div>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={(e) =>
                        animeScopeRef.current?.methods.nudgeSearchIcon(
                          e.currentTarget.querySelector(".search-icon-glyph")
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FF5A36] hover:bg-[#E64825] text-white font-body font-medium text-[15px] shadow-[0_8px_20px_-4px_rgba(255,90,54,0.45)] transition-colors duration-state-change shrink-0"
                    >
                      <span>Search</span>
                      <span className="search-icon-glyph material-symbols-outlined text-[19px]" aria-hidden="true">
                        search
                      </span>
                    </motion.button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      <main className="flex-1 relative z-10">
        {/* SECTION 2: HANDPICKED STAYS (Asymmetric 35% / 65% 3D Carousel) */}
        <section id="featured-hotels" className="w-full editorial-container mx-auto py-section relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 relative flex flex-col items-start gap-md"
            >
              <svg
                className="hidden lg:block absolute -top-10 -left-6 w-56 h-56 text-deep-ocean-teal opacity-10 pointer-events-none"
                viewBox="0 0 200 200"
                fill="none"
                aria-hidden="true"
              >
                <path
                  className="temple-outline-path"
                  d="M100 15 L112 55 L135 65 L120 95 L145 120 L145 175 L55 175 L55 120 L80 95 L65 65 L88 55 Z"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  className="temple-outline-path"
                  d="M80 175 L80 135 Q100 115 120 135 L120 175"
                  stroke="currentColor"
                  strokeWidth="2"
                />
              </svg>

              <span className="font-label text-label-md text-deep-ocean-teal uppercase tracking-widest">
                — HANDPICKED STAYS
              </span>

              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-slate text-balance min-w-0">
                <span>Find Your Place In </span>
                <em className="font-display text-display-lg-mobile md:text-display-lg italic text-sunset-coral-hover">
                  Paradise.
                </em>
              </h2>

              <p className="font-body text-body-md text-muted-slate max-w-prose text-pretty">
                From Chao Phraya riverside sanctuaries to beachfront pool resorts in Pattaya and Phuket, every property is vetted for instant rate confirmation.
              </p>

              <div className="flex items-center gap-md pt-sm">
                <Link
                  href="/hotels/search"
                  className="inline-flex items-center gap-sm px-lg py-sm rounded-full bg-surface border border-deep-ocean-teal text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">Explore Hotels →</span>
                </Link>
              </div>

              <div className="flex items-center gap-md pt-md">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Previous hotel"
                  onClick={() => stepCarousel(-1)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface border border-ice-border text-deep-ocean-teal hover:bg-surface-tint transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_back
                  </span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Next hotel"
                  onClick={() => stepCarousel(1)}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-deep-ocean-teal text-on-primary hover:bg-midnight-lagoon transition-colors duration-state-change"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </motion.button>
                <div className="flex items-center gap-xs pl-sm">
                  {CAROUSEL_HOTELS.map((h, idx) => (
                    <button
                      key={h.code}
                      type="button"
                      aria-label={`Select ${h.name}`}
                      onClick={() => selectCarouselIndex(idx)}
                      className="relative h-2.5 flex items-center justify-center cursor-pointer"
                    >
                      {idx === activeIndex ? (
                        <motion.span
                          layoutId="carouselActiveDot"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="block w-6 h-2 rounded-full bg-sunset-coral"
                        />
                      ) : (
                        <span className="block w-2 h-2 rounded-full bg-ice-border hover:bg-muted-slate/40 transition-colors" />
                      )}
                    </button>
                  ))}
                </div>
                <span className="ml-auto font-label text-label-sm text-muted-slate tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(CAROUSEL_HOTELS.length).padStart(2, "0")}
                </span>
              </div>
            </motion.div>

            {/* Right 65% Interactive 3D Coverflow Hotel Slider */}
            <div
              className="lg:col-span-8 relative"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              {/* Desktop & Tablet 3D Perspective Coverflow Stage */}
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.08}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -45 || info.velocity.x < -300) {
                    stepCarousel(1);
                  } else if (info.offset.x > 45 || info.velocity.x > 300) {
                    stepCarousel(-1);
                  }
                }}
                style={{ perspective: 1300 }}
                className="hidden md:flex relative h-[490px] items-center justify-center cursor-grab active:cursor-grabbing"
              >
                {CAROUSEL_HOTELS.map((hotel, idx) => {
                  const offset = getCarouselOffset(idx, activeIndex, CAROUSEL_HOTELS.length);
                  const isActive = offset === 0;
                  const slotMotion = getSlotMotionProps(offset, slideDirection);
                  const isVisibleWing = offset === -1 || offset === 1;

                  return (
                    <motion.div
                      key={hotel.code}
                      initial={false}
                      animate={slotMotion}
                      whileHover={
                        isActive
                          ? { y: -12, scale: 1.07 }
                          : isVisibleWing
                            ? { y: 2, scale: 0.93, opacity: 1 }
                            : undefined
                      }
                      transition={CAROUSEL_SPRING}
                      style={{
                        transformStyle: "preserve-3d",
                        pointerEvents: offset === 2 ? "none" : "auto",
                      }}
                      className={`group absolute w-[230px] lg:w-[238px] xl:w-[274px] ${
                        isActive ? "z-30" : ""
                      }`}
                    >
                      <HotelSlideCard
                        hotel={hotel}
                        isActive={isActive}
                        isFavorite={favorites.includes(hotel.code)}
                        formattedPrice={formatPrice(hotel.nightlyThb)}
                        onToggleFavorite={toggleFavorite}
                        onActivate={() => selectCarouselIndex(idx)}
                      />
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* Mobile Swipeable Single-Card Slider */}
              <div className="md:hidden relative overflow-hidden py-2">
                <AnimatePresence mode="popLayout" custom={slideDirection} initial={false}>
                  <motion.div
                    key={CAROUSEL_HOTELS[activeIndex].code}
                    custom={slideDirection}
                    variants={MOBILE_SLIDE_VARIANTS}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={CAROUSEL_SPRING}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.18}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -40 || info.velocity.x < -250) stepCarousel(1);
                      else if (info.offset.x > 40 || info.velocity.x > 250) stepCarousel(-1);
                    }}
                    className="group max-w-sm mx-auto"
                  >
                    <HotelSlideCard
                      hotel={CAROUSEL_HOTELS[activeIndex]}
                      isActive
                      isFavorite={favorites.includes(CAROUSEL_HOTELS[activeIndex].code)}
                      formattedPrice={formatPrice(CAROUSEL_HOTELS[activeIndex].nightlyThb)}
                      onToggleFavorite={toggleFavorite}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: EXPLORE DESTINATIONS — Thailand Is Calling. */}
        <section className="w-full editorial-container mx-auto pb-section">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-md mb-xl"
          >
            <div>
              <p className="font-label text-label-md text-deep-ocean-teal uppercase tracking-widest mb-xs">
                — EXPLORE DESTINATIONS
              </p>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-slate min-w-0">
                <span>Thailand Is </span>
                <em className="font-display text-display-lg-mobile md:text-display-lg italic text-sunset-coral-hover">
                  Calling.
                </em>
              </h2>
            </div>
            <Link
              href="/hotels/search"
              className="inline-flex items-center gap-sm px-lg py-sm rounded-full bg-deep-ocean-teal hover:bg-midnight-lagoon text-on-primary transition-colors duration-state-change self-start md:self-auto"
            >
              <span className="font-label text-label-lg">Explore All →</span>
            </Link>
          </motion.div>

          <motion.div
            variants={DEST_GRID_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-md"
          >
            {DESTINATIONS.map((dest) => (
              <motion.div
                key={dest.name}
                variants={DEST_CARD_VARIANTS}
                whileHover={{ y: -8, scale: 1.025 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 220, damping: 16, mass: 0.85 }}
              >
                <Link
                  href={`/hotels/search?dest=${encodeURIComponent(dest.slug)}`}
                  onMouseEnter={(e) =>
                    animeScopeRef.current?.methods.nudgeDestArrow(
                      e.currentTarget.querySelector(".dest-card-arrow")
                    )
                  }
                  className="group relative rounded-xl overflow-hidden min-h-[320px] flex flex-col justify-end shadow-ocean hover:shadow-ocean-lg transition-shadow duration-500"
                >
                  <img
                    src={dest.image}
                    alt={`${dest.name} — ${dest.tagline}`}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-lagoon/90 via-midnight-lagoon/20 to-transparent" />
                  <div className="relative z-10 p-md flex items-end justify-between gap-xs">
                    <div>
                      <h3 className="font-title text-title-md text-on-primary">{dest.name}</h3>
                      <p className="font-body text-body-sm text-surface-tint">{dest.tagline}</p>
                    </div>
                    <span className="dest-card-arrow inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface text-deep-ocean-teal shrink-0">
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* SECTION 4: CURATED PACKAGES — More Than a Stay. It's an Experience. */}
        <section
          id="holiday-packages"
          className="w-full bg-gradient-to-br from-[#EDF6FF] via-[#F4F9FF] to-[#E6F1FC] py-section relative overflow-hidden"
        >
          {/* Decorative Ambient Route Arc Drawn on Scroll via Anime.js */}
          <svg
            className="hidden lg:block absolute inset-x-0 top-12 w-full h-56 text-deep-ocean-teal/15 pointer-events-none"
            viewBox="0 0 1440 220"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="pkg-flight-path"
              d="M-40 165 Q 340 25 740 120 T 1480 45"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="7 9"
            />
          </svg>

          <div className="relative z-10 w-full editorial-container mx-auto flex flex-col gap-xl">
            {/* Editorial Header Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-md"
            >
              <div>
                <span className="font-label text-label-md text-deep-ocean-teal uppercase tracking-widest block mb-xs">
                  — CURATED PACKAGES
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-slate min-w-0">
                  <span>More Than a Stay. It&apos;s an </span>
                  <em className="font-display text-display-lg-mobile md:text-display-lg italic text-sunset-coral-hover">
                    Experience.
                  </em>
                </h2>
                <p className="font-body text-body-md text-muted-slate max-w-2xl mt-sm">
                  Seamless multi-day Thailand itineraries bundling 5-star resorts, private airport &amp; speedboat transfers, and curated island tours.
                </p>
              </div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="shrink-0">
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-xs px-lg py-sm rounded-full bg-surface border border-deep-ocean-teal text-deep-ocean-teal hover:bg-deep-ocean-teal hover:text-on-primary shadow-sm transition-colors duration-state-change"
                >
                  <span className="font-label text-label-lg">View All Packages →</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Asymmetric Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
              {/* Left Living Experience Video Portal */}
              <motion.div
                initial={{ opacity: 0, x: -24, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className="lg:col-span-5 relative flex justify-center"
              >
                <div className="group relative w-full max-w-md">
                  <div className="relative aspect-[4/3] rounded-[36px] rounded-tl-[88px] rounded-br-[88px] overflow-hidden shadow-ocean-lg border-4 border-white/80">
                    <img
                      src={HERO_IMAGES.vibeVideo}
                      alt="Live the Thailand Vibe longtail boat"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-midnight-lagoon/80 via-midnight-lagoon/20 to-transparent" />

                    {/* Center Play CTA with Anime.js Sonar Rings */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-md p-lg text-center">
                      <div className="relative flex items-center justify-center">
                        <span
                          className="vibe-pulse-ring absolute w-16 h-16 rounded-full border-2 border-white/75 pointer-events-none"
                          aria-hidden="true"
                        />
                        <span
                          className="vibe-pulse-ring absolute w-16 h-16 rounded-full border-2 border-white/55 pointer-events-none"
                          aria-hidden="true"
                        />
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.92 }}
                          onClick={() => setVideoModalOpen(true)}
                          aria-label="Play Thailand Vibe video"
                          className="relative z-10 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/25 hover:bg-white/35 backdrop-blur-md border border-white/60 text-white shadow-ocean transition-colors"
                        >
                          <span
                            className="material-symbols-outlined text-headline-md"
                            style={{ fontVariationSettings: "'FILL' 1" }}
                            aria-hidden="true"
                          >
                            play_arrow
                          </span>
                        </motion.button>
                      </div>
                      <span className="font-display italic text-headline-sm text-white drop-shadow-sm">
                        Live the Thailand Vibe
                      </span>
                    </div>
                  </div>

                  {/* Floating Ambient Review & Destination Badge */}
                  <motion.div
                    animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                    className="hidden sm:flex items-center gap-3 absolute -bottom-5 left-4 right-8 bg-white/95 backdrop-blur-xl border border-ice-border rounded-2xl px-4 py-3 shadow-ocean"
                  >
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-coral-tint text-[#FF5A36] shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        auto_awesome
                      </span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block font-label text-[12px] text-deep-slate truncate">
                        {featuredPackage.destinationsLabel}
                      </span>
                      <span className="block font-body text-[11px] text-muted-slate">
                        ★ {featuredPackage.rating.toFixed(1)} • {featuredPackage.reviewCount} verified travelers
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Right Interactive Multi-Package Deck */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ type: "spring", stiffness: 160, damping: 20 }}
                className="lg:col-span-7 flex flex-col gap-md"
              >
                {/* Package Switcher Pill Tabs */}
                <div
                  role="tablist"
                  aria-label="Featured holiday packages"
                  className="flex flex-wrap items-center gap-2"
                >
                  {PACKAGES.map((pkg, idx) => {
                    const active = idx === activePkgIndex;
                    const primaryPlace =
                      pkg.slug === "grand-thailand-north-south-trail"
                        ? "Grand Thailand"
                        : pkg.destinationsLabel.split("•")[0].trim();
                    return (
                      <button
                        key={pkg.slug}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => {
                          setActivePkgIndex(idx);
                          animeScopeRef.current?.methods.pulsePackagePrice?.();
                        }}
                        className={`relative px-3.5 py-1.5 rounded-full font-body text-[12px] font-medium transition-colors ${
                          active
                            ? "text-white"
                            : "bg-white/85 text-deep-slate hover:bg-white border border-ice-border"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="pkgSpotlightTab"
                            transition={SPRING_TAB}
                            className="absolute inset-0 rounded-full bg-deep-ocean-teal shadow-sm z-0"
                          />
                        )}
                        <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                          <span className="font-semibold">{pkg.nights}N/{pkg.days}D</span>
                          <span className={active ? "text-white/85" : "text-muted-slate"}>
                            • {primaryPlace}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Morphing Spotlight Package Card */}
                <AnimatePresence mode="wait">
                  <motion.article
                    key={featuredPackage.slug}
                    initial={{ opacity: 0, y: 14, scale: 0.985 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                      transition: {
                        opacity: { duration: 0.25, ease: "easeOut" },
                        y: { type: "spring", stiffness: 260, damping: 24 },
                        scale: { type: "spring", stiffness: 260, damping: 24 },
                      },
                    }}
                    exit={{ opacity: 0, y: -10, scale: 0.985, transition: { duration: 0.14 } }}
                    whileHover={{ y: -4 }}
                    className="group bg-surface rounded-2xl border border-ice-border overflow-hidden shadow-ocean-lg grid grid-cols-1 md:grid-cols-12"
                  >
                    <div className="md:col-span-5 relative min-h-[260px] overflow-hidden">
                      <img
                        src={featuredPackage.image}
                        alt={featuredPackage.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight-lagoon/50 via-transparent to-transparent" />
                      <span className="absolute top-md left-md inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-deep-ocean-teal shadow-sm">
                        <span className="material-symbols-outlined text-[15px] text-[#FF5A36]" aria-hidden="true">
                          schedule
                        </span>
                        <span className="font-label text-label-sm">{featuredPackage.durationLabel}</span>
                      </span>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.85 }}
                        aria-label={`Save ${featuredPackage.title}`}
                        onClick={() => toggleFavorite(featuredPackage.slug)}
                        className="absolute top-md right-md inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm text-sunset-coral-hover shadow-sm"
                      >
                        <span
                          className="material-symbols-outlined text-body-lg"
                          style={favorites.includes(featuredPackage.slug) ? { fontVariationSettings: "'FILL' 1" } : undefined}
                          aria-hidden="true"
                        >
                          {favorites.includes(featuredPackage.slug) ? "favorite" : "favorite_border"}
                        </span>
                      </motion.button>
                      <span className="absolute bottom-md left-md inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-tint text-on-amber-tint text-[12px] font-semibold">
                        ★ {featuredPackage.rating.toFixed(1)} ({featuredPackage.reviewCount})
                      </span>
                    </div>

                    <div className="md:col-span-7 p-lg flex flex-col justify-between gap-md">
                      <div>
                        <div className="flex items-start justify-between gap-sm">
                          <div>
                            <h3 className="font-headline text-headline-sm text-deep-slate">
                              {featuredPackage.title}
                            </h3>
                            <p className="font-display italic text-title-md text-sunset-coral-hover">
                              {featuredPackage.subtitleHighlight}
                            </p>
                          </div>
                          <span className="inline-flex items-center px-sm py-xs rounded-full bg-surface-tint text-on-surface-tint border border-ice-border shrink-0">
                            <span className="font-label text-label-sm">AIRMAIL • TH</span>
                          </span>
                        </div>

                        <p className="font-body text-body-sm text-muted-slate mt-xs leading-relaxed">
                          {featuredPackage.summary}
                        </p>

                        <div className="grid grid-cols-2 gap-2 pt-md">
                          {featuredPackage.highlights.slice(0, 4).map((hl) => (
                            <span
                              key={hl.label}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface-tint/60 text-deep-ocean-teal"
                            >
                              <span className="material-symbols-outlined text-[16px] text-[#FF5A36] shrink-0" aria-hidden="true">
                                {hl.icon}
                              </span>
                              <span className="font-label text-[12px] truncate">{hl.label}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <footer className="pt-md border-t border-dashed border-ice-border flex items-center justify-between gap-md">
                        <div>
                          <span className="font-body text-[12px] text-muted-slate block">From (per traveler)</span>
                          <span className="pkg-price-readout inline-block font-headline text-headline-md text-deep-slate tabular-nums">
                            {formatPrice(featuredPackage.priceThb)}
                          </span>
                        </div>
                        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
                          <Link
                            href={`/packages/${featuredPackage.slug}`}
                            className="inline-flex items-center gap-1.5 px-lg py-sm rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-md transition-colors duration-state-change"
                          >
                            <span className="font-label text-label-lg">View Details →</span>
                          </Link>
                        </motion.div>
                      </footer>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </motion.div>
            </div>
          </div>
        </section>

        {/* SECTION 5: TRUST & VALUE STRIP */}
        <section className="w-full editorial-container mx-auto py-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="trust-strip-grid bg-surface rounded-full border border-ice-border shadow-ocean px-xl py-lg grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg divide-y sm:divide-y-0 lg:divide-x divide-ice-border"
          >
            <div className="flex items-center justify-center gap-sm pt-sm sm:pt-0">
              <span className="trust-icon material-symbols-outlined text-emerald-green text-title-lg" aria-hidden="true">
                bolt
              </span>
              <span className="font-label text-label-lg text-deep-slate">Real-Time Availability</span>
            </div>
            <div className="flex items-center justify-center gap-sm pt-sm sm:pt-0 lg:pl-lg">
              <span className="trust-icon material-symbols-outlined text-deep-ocean-teal text-title-lg" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-lg text-deep-slate">Curated Thailand Experts</span>
            </div>
            <div className="flex items-center justify-center gap-sm pt-sm sm:pt-0 lg:pl-lg">
              <span className="trust-icon material-symbols-outlined text-deep-ocean-teal text-title-lg" aria-hidden="true">
                receipt_long
              </span>
              <span className="font-label text-label-lg text-deep-slate">Instant Vouchers &amp; Invoices</span>
            </div>
            <div className="flex items-center justify-center gap-sm pt-sm sm:pt-0 lg:pl-lg">
              <span className="trust-icon material-symbols-outlined text-sunset-coral-hover text-title-lg" aria-hidden="true">
                support_agent
              </span>
              <span className="font-label text-label-lg text-deep-slate">24/7 Local Support</span>
            </div>
          </motion.div>
        </section>
      </main>

      <Footer showNewsletter />

      {/* EXPERIENCE VIDEO MODAL */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-midnight-lagoon/80 backdrop-blur-sm flex items-center justify-center p-lg"
          >
            <motion.div
              variants={modalCardVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="bg-surface rounded-xl border border-ice-border max-w-2xl w-full overflow-hidden shadow-ocean-lg"
            >
              <div className="p-md border-b border-ice-border flex items-center justify-between">
                <h2 className="font-title text-title-lg text-deep-slate">
                  VacayyMode • Live the Thailand Vibe
                </h2>
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="Close video preview"
                  className="w-9 h-9 rounded-full bg-canvas text-deep-slate flex items-center justify-center"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <div className="relative aspect-video bg-midnight-lagoon">
                <img
                  src={HERO_IMAGES.vibeVideo}
                  alt="Thailand coastal lagoon preview"
                  className="w-full h-full object-cover opacity-85"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-lagoon/90 via-transparent to-transparent flex flex-col justify-end p-xl text-on-primary">
                  <p className="font-display italic text-display-lg-mobile text-coral-tint">
                    From Bangkok’s Chao Phraya to Andaman Lagoons
                  </p>
                  <p className="font-body text-body-md text-surface-tint mt-xs">
                    Handpicked 5-star sanctuaries, private yacht transfers, and instant digital vouchers.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
