"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, createScope, onScroll, spring, stagger, svg } from "animejs";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { Container } from "@/components/ui";

interface FooterProps {
  showNewsletter?: boolean;
}

const FOOTER_LINK_CLASS =
  "group relative inline-flex items-center gap-1.5 self-start font-body text-body-md text-surface-tint hover:text-white transition-all duration-200 hover:translate-x-1 after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-[1.5px] after:w-full after:bg-sunset-coral after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300";

export function Footer({ showNewsletter = false }: FooterProps) {
  const { currency } = useStorefront();
  const footerRef = useRef<HTMLElement | null>(null);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const scope = createScope({ root: footerRef }).add((self) => {
      const horizonLines = svg.createDrawable(".footer-line-draw");
      if (horizonLines.length > 0) {
        animate(horizonLines, {
          draw: ["0 0", "0 1"],
          duration: 1500,
          delay: stagger(180),
          ease: "inOutCubic",
          autoplay: onScroll({
            target: ".footer-root",
            enter: "bottom top+=80",
          }),
        });
      }

      const routePaths = svg.createDrawable(".footer-flight-curve");
      if (routePaths.length > 0) {
        animate(routePaths, {
          draw: ["0 0", "0 1"],
          duration: 1900,
          ease: "inOutSine",
          autoplay: onScroll({
            target: ".footer-root",
            enter: "bottom top+=80",
          }),
        });
      }

      animate(".footer-waypoint", {
        scale: [0.4, 1.25, 1],
        opacity: [0, 1],
        duration: 750,
        delay: stagger(240),
        ease: spring({ bounce: 0.45, duration: 750 }),
        autoplay: onScroll({
          target: ".footer-root",
          enter: "bottom top+=80",
        }),
      });

      const flightPath = svg.createMotionPath(".footer-flight-curve");
      animate(".footer-plane-icon", {
        translateX: flightPath.translateX,
        translateY: flightPath.translateY,
        rotate: [-15, -9, -15],
        opacity: [0, 1, 1, 1, 0],
        duration: 12000,
        loop: true,
        ease: "linear",
      });

      self?.add("nudgeArrow", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          x: [0, 5, 0],
          duration: 420,
          ease: spring({ bounce: 0.45, duration: 420 }),
        });
      });
    });

    return () => {
      scope.revert();
    };
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      ref={footerRef}
      className="footer-root bg-gradient-to-b from-deep-ocean-teal via-[#003854] to-midnight-lagoon text-on-primary relative overflow-hidden no-print"
    >
      {/* Top Horizon Wave Crest + Gliding Airplane Along Top Edge */}
      <div className="relative z-20 w-full h-16 sm:h-20 -mb-px pointer-events-none">
        <svg
          className="w-full h-full text-canvas block"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 0 H1440 V30 C1180 76 890 14 640 46 C390 78 180 18 0 50 Z"
            fill="currentColor"
          />
          <path
            className="footer-flight-curve"
            d="M-30 56 C180 18 390 78 640 46 C890 14 1180 76 1470 26"
            fill="none"
            stroke="#FF5A36"
            strokeOpacity="0.82"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <path
            className="footer-line-draw"
            d="M0 64 C240 32 450 82 720 54 C990 26 1210 72 1440 44"
            fill="none"
            stroke="#7DD3FC"
            strokeOpacity="0.38"
            strokeWidth="1.5"
          />
          <circle className="footer-waypoint" cx="235" cy="40" r="4" fill="#FF5A36" />
          <circle className="footer-waypoint" cx="640" cy="46" r="4" fill="#7DD3FC" />
          <circle className="footer-waypoint" cx="1165" cy="54" r="4" fill="#FF5A36" />
        </svg>

        <div
          className="footer-plane-icon hidden md:flex items-center justify-center absolute top-0 left-0 -ml-3.5 mt-0.5 origin-center"
          aria-hidden="true"
        >
          <span className="absolute w-7 h-7 rounded-full bg-sunset-coral/40 blur-sm" />
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="relative text-white drop-shadow-[0_2px_10px_rgba(255,90,54,0.95)]"
          >
            {/* East-facing airplane (nose at x=22, swept wings back toward tail at x=2) */}
            <path d="M22 12c0-.85-.7-1.5-1.6-1.5H15L9.5 3H7.5l2.5 7.5H5L3.5 8H2l1 4-1 4h1.5L5 13.5h5L7.5 21h2L15 13.5h5.4c.9 0 1.6-.65 1.6-1.5z" />
          </svg>
        </div>
      </div>

      {/* Subtle Ambient Coral Horizon Glow */}
      <div
        className="pointer-events-none absolute top-16 right-12 w-80 h-80 rounded-full bg-sunset-coral/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative z-10 pt-xl pb-xl flex flex-col gap-2xl">
        {showNewsletter && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ type: "spring", stiffness: 180, damping: 22 }}
            className="sea-glass rounded-2xl p-lg md:p-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-lg relative overflow-hidden"
          >
            <div className="relative z-10">
              <p className="font-label text-label-md text-coral-tint uppercase tracking-widest mb-xs flex items-center gap-2">
                <span className="inline-block w-5 h-[2px] bg-sunset-coral rounded-full" aria-hidden="true" />
                <span>Stay In The Loop</span>
              </p>
              <h2 className="font-headline text-headline-md text-on-primary">
                <span>Your Next Adventure Starts in Your </span>
                <em className="font-display italic text-coral-tint">Inbox.</em>
              </h2>
            </div>

            <AnimatePresence mode="wait">
              {subscribed ? (
                <motion.div
                  key="subscribed-pill"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 22 }}
                  className="px-lg py-md rounded-full bg-emerald-tint text-on-emerald-tint flex items-center gap-sm shadow-sm"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="font-label text-label-md">
                    Subscribed! Welcome to curated Thailand getaways.
                  </span>
                </motion.div>
              ) : (
                <motion.form
                  key="subscribe-form"
                  onSubmit={handleSubscribe}
                  className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-sm relative z-10"
                >
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="rounded-full bg-surface text-deep-slate placeholder:text-muted-slate px-lg py-md border-0 focus:ring-2 focus:ring-sunset-coral font-body text-body-md min-w-[280px] shadow-sm"
                  />
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center justify-center gap-sm px-lg py-md rounded-full bg-sunset-coral hover:bg-sunset-coral-hover text-white shadow-md transition-colors duration-state-change shrink-0"
                  >
                    <span className="font-label text-label-lg">Subscribe</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-xl">
          <div className="lg:col-span-4 flex flex-col gap-md">
            <Link href="/" className="inline-flex items-center self-start hover:scale-[1.02] transition-transform">
              <BrandLogo surface="dark" size="lg" />
            </Link>
            <p className="font-display italic text-headline-sm text-surface-tint">
              Thailand Is Better When You Explore More.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 font-label text-[11px] text-surface-tint">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-green" aria-hidden="true" />
                TAT Licensed Thailand Specialist
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 border border-white/15 font-label text-[11px] text-surface-tint">
                BKK • HKT • USM
              </span>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-sm">
            <h3 className="font-label text-label-lg text-on-primary mb-xs flex items-center gap-2">
              <span className="w-3 h-[2px] bg-sunset-coral rounded-full" aria-hidden="true" />
              <span>Contact Us</span>
            </h3>
            <a href="tel:+660803002866" className={FOOTER_LINK_CLASS}>
              +66 0803002866
            </a>
            <Link href="/contact-us" className={FOOTER_LINK_CLASS}>
              WhatsApp Concierge
            </Link>
            <a href="mailto:info@vacayymode.com" className={FOOTER_LINK_CLASS}>
              info@vacayymode.com
            </a>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-sm">
            <h3 className="font-label text-label-lg text-on-primary mb-xs flex items-center gap-2">
              <span className="w-3 h-[2px] bg-sunset-coral rounded-full" aria-hidden="true" />
              <span>Company</span>
            </h3>
            <Link href="/about-us" className={FOOTER_LINK_CLASS}>
              About Us
            </Link>
            <Link href="/contact-us" className={FOOTER_LINK_CLASS}>
              Contact Us
            </Link>
            <Link href="/faq" className={FOOTER_LINK_CLASS}>
              FAQ
            </Link>
            <Link href="/extras" className={FOOTER_LINK_CLASS}>
              Extra Screens
            </Link>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-sm">
            <h3 className="font-label text-label-lg text-on-primary mb-xs flex items-center gap-2">
              <span className="w-3 h-[2px] bg-sunset-coral rounded-full" aria-hidden="true" />
              <span>Policies &amp; Partners</span>
            </h3>
            <Link href="/terms-and-conditions" className={FOOTER_LINK_CLASS}>
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy-policy" className={FOOTER_LINK_CLASS}>
              Privacy Statement
            </Link>
            <Link href="/become-a-partner" className={FOOTER_LINK_CLASS}>
              Become a Partner
            </Link>
            <Link href="/list-your-property" className={FOOTER_LINK_CLASS}>
              List Your Property
            </Link>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-sm">
            <h3 className="font-label text-label-lg text-on-primary mb-xs flex items-center gap-2">
              <span className="w-3 h-[2px] bg-sunset-coral rounded-full" aria-hidden="true" />
              <span>Follow Us</span>
            </h3>
            <div className="flex items-center gap-sm">
              {[
                { href: "#instagram", label: "Instagram", icon: "photo_camera" },
                { href: "#facebook", label: "Facebook", icon: "public" },
                { href: "#youtube", label: "YouTube", icon: "play_circle" },
              ].map((soc) => (
                <motion.a
                  key={soc.label}
                  href={soc.href}
                  aria-label={soc.label}
                  whileHover={{ y: -4, scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full sea-glass text-on-primary hover:bg-sunset-coral hover:text-white hover:border-sunset-coral transition-colors duration-state-change shadow-sm"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {soc.icon}
                  </span>
                </motion.a>
              ))}
            </div>
            <p className="font-body text-[12px] text-surface-tint/75 pt-xs">
              Daily curations from Bangkok, Phuket &amp; Krabi.
            </p>
          </div>
        </div>

        {/* Animated Bottom Horizon Line + Copyright & Smooth Scroll Back-to-Top */}
        <div className="relative pt-lg flex flex-col sm:flex-row items-center justify-between gap-md">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent origin-left"
            aria-hidden="true"
          />

          <p className="font-body text-body-sm text-surface-tint">
            © 2026 VacayyMode. All rights reserved.
          </p>

          <div className="flex items-center gap-md">
            <span className="font-label text-label-md text-surface-tint">{currency} • English</span>
            <motion.button
              type="button"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-sunset-coral border border-white/20 hover:border-sunset-coral text-white font-label text-[12px] transition-colors"
            >
              <span>Back to Top</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                north
              </span>
            </motion.button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
