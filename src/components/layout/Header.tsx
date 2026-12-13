"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { animate, createScope, spring } from "animejs";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useStorefront } from "@/components/providers/StorefrontProvider";
import { Container } from "@/components/ui";
import { CURRENCIES } from "@/lib/currency";
import type { CurrencyCode } from "@/types/storefront";

interface HeaderProps {
  variant?: "floating" | "sticky";
  subBar?: React.ReactNode;
}

const NAV_ITEMS = [
  {
    id: "hotels",
    label: "Hotels",
    href: "/hotels/search",
    icon: "hotel",
    matches: (p: string) => p.startsWith("/hotels"),
  },
  {
    id: "packages",
    label: "Holiday Packages",
    href: "/packages",
    icon: "luggage",
    matches: (p: string) => p.startsWith("/packages"),
  },
  {
    id: "find-booking",
    label: "Find My Booking",
    href: "/find-booking",
    icon: "confirmation_number",
    matches: (p: string) => p.startsWith("/find-booking"),
  },
  {
    id: "partner",
    label: "Become a Partner",
    href: "/become-a-partner",
    icon: "handshake",
    matches: (p: string) => p.startsWith("/become-a-partner") || p.startsWith("/list-your-property"),
  },
];

const NAV_SPRING = {
  type: "spring" as const,
  stiffness: 340,
  damping: 26,
  mass: 0.8,
};

export function Header({ variant = "sticky", subBar }: HeaderProps) {
  const pathname = usePathname();
  const { currency, setCurrency, user, logout } = useStorefront();
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const navScopeRoot = useRef<HTMLDivElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const navScope = useRef<ReturnType<typeof createScope> | null>(null);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    if (!navScopeRoot.current) return;
    navScope.current = createScope({ root: navScopeRoot }).add((self) => {
      self?.add("pulseBrand", () => {
        animate(".nav-brand-logo", {
          scale: [1, 1.05, 1],
          duration: 420,
          ease: spring({ bounce: 0.45 }),
        });
      });

      self?.add("nudgeNavIcon", (el: HTMLElement | null) => {
        if (!el) return;
        animate(el, {
          y: [0, -2.5, 0],
          rotate: [0, -10, 6, 0],
          scale: [1, 1.18, 1],
          duration: 460,
          ease: spring({ bounce: 0.45, duration: 460 }),
        });
      });

      self?.add("pulseCurrency", () => {
        animate(".nav-currency-pill", {
          scale: [0.94, 1.06, 1],
          duration: 420,
          ease: spring({ bounce: 0.42, duration: 420 }),
        });
      });
    });
    return () => {
      navScope.current?.revert();
      navScope.current = null;
    };
  }, []);

  const isFloating = variant === "floating";

  const navContent = (
    <div ref={navScopeRoot} className="w-full flex items-center justify-between gap-md">
      <Link
        href="/"
        onMouseEnter={() => navScope.current?.methods?.pulseBrand?.()}
        className="nav-brand-logo flex items-center shrink-0 origin-left"
      >
        <BrandLogo surface="dark" size={isFloating ? "xl" : "lg"} />
      </Link>

      <nav
        aria-label="Primary navigation"
        onMouseLeave={() => setHoveredNav(null)}
        className="hidden lg:flex items-center gap-1.5"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.matches(pathname);
          const highlighted = hoveredNav ? hoveredNav === item.id : active;
          return (
            <Link
              key={item.id}
              href={item.href}
              onMouseEnter={(e) => {
                setHoveredNav(item.id);
                navScope.current?.methods?.nudgeNavIcon?.(
                  e.currentTarget.querySelector(".nav-item-icon")
                );
              }}
              className={`group relative inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full font-body text-[14px] xl:text-[15px] font-medium transition-colors duration-200 ${
                active || hoveredNav === item.id ? "text-white" : "text-white/85 hover:text-white"
              }`}
            >
              {highlighted && (
                <motion.span
                  layoutId="navHoverPill"
                  transition={NAV_SPRING}
                  className={
                    isFloating
                      ? "absolute inset-0 rounded-full bg-gradient-to-r from-white/25 via-sky-200/20 to-[#FF5A36]/25 border border-white/25 backdrop-blur-md z-0"
                      : "absolute inset-0 rounded-full bg-gradient-to-r from-white/15 to-[#FF5A36]/25 border border-white/15 z-0"
                  }
                />
              )}

              <span
                className={`nav-item-icon relative z-10 material-symbols-outlined text-[17px] transition-colors duration-200 ${
                  active
                    ? "text-[#FF7A59]"
                    : "text-sky-200/80 group-hover:text-[#FF8A6B]"
                }`}
                aria-hidden="true"
              >
                {item.icon}
              </span>

              <span className="relative z-10 whitespace-nowrap">{item.label}</span>

              {active && (
                <motion.span
                  layoutId="navActiveUnderline"
                  transition={NAV_SPRING}
                  className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-[#FF5A36] to-amber-300 z-10"
                />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-3 shrink-0">
        <div
          className={`nav-currency-pill relative rounded-full transition-colors ${
            isFloating
              ? "bg-white/10 hover:bg-white/20 border border-white/20"
              : "sea-glass hover:border-white/40"
          }`}
        >
          <label htmlFor="currency-switcher" className="sr-only">
            Select Currency
          </label>
          <select
            id="currency-switcher"
            aria-label="Currency selector"
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value as CurrencyCode);
              navScope.current?.methods?.pulseCurrency?.();
            }}
            className="appearance-none bg-none bg-transparent border-0 text-white font-body font-medium text-[13px] xl:text-[14px] pl-3.5 pr-7 py-1.5 cursor-pointer focus:outline-none focus:ring-0"
          >
            {Object.values(CURRENCIES).map((c) => (
              <option key={c.code} value={c.code} className="text-deep-slate bg-surface">
                {isFloating ? c.code : c.label}
              </option>
            ))}
          </select>
          <span
            className="material-symbols-outlined text-white/90 text-[16px] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          >
            expand_more
          </span>
        </div>

        {user ? (
          <div ref={userMenuRef} className="relative">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-xs px-4 py-2 rounded-full bg-white text-deep-slate hover:bg-[#FF5A36] hover:text-white transition-colors duration-state-change shadow-sm group"
            >
              <span
                className="material-symbols-outlined text-[18px] text-deep-ocean-teal group-hover:text-white transition-colors"
                aria-hidden="true"
              >
                {user.role === "B2B_AGENT" ? "verified_user" : "person"}
              </span>
              <span className="font-body font-medium text-[14px] hidden sm:inline">
                {user.name.split(" ")[0]}
              </span>
              <motion.span
                animate={{ rotate: menuOpen ? 180 : 0 }}
                transition={NAV_SPRING}
                className="material-symbols-outlined text-[18px]"
                aria-hidden="true"
              >
                expand_more
              </motion.span>
            </motion.button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="absolute right-0 mt-sm w-56 rounded-xl bg-surface border border-ice-border shadow-ocean-lg py-xs z-50 text-deep-slate overflow-hidden"
                >
                  <div className="px-md py-sm border-b border-ice-border bg-surface-tint/40">
                    <p className="font-label text-label-md text-deep-slate">{user.name}</p>
                    <p className="font-body text-body-sm text-muted-slate">
                      {user.role === "B2B_AGENT" ? "Verified B2B Agent" : "Traveler"}
                    </p>
                  </div>
                  <Link
                    href="/my-bookings"
                    onClick={() => setMenuOpen(false)}
                    className="block px-md py-sm font-body text-body-md hover:bg-surface-tint hover:text-deep-ocean-teal transition-colors"
                  >
                    My Bookings
                  </Link>
                  <Link
                    href="/quotations"
                    onClick={() => setMenuOpen(false)}
                    className="block px-md py-sm font-body text-body-md hover:bg-surface-tint hover:text-deep-ocean-teal transition-colors"
                  >
                    Saved Quotations
                  </Link>
                  <Link
                    href="/rewards"
                    onClick={() => setMenuOpen(false)}
                    className="block px-md py-sm font-body text-body-md hover:bg-surface-tint hover:text-deep-ocean-teal transition-colors"
                  >
                    Loyalty Rewards
                  </Link>
                  {user.role === "B2B_AGENT" && (
                    <>
                      <div className="my-xs border-t border-ice-border" />
                      <Link
                        href="/agent/statements"
                        onClick={() => setMenuOpen(false)}
                        className="block px-md py-sm font-body text-body-md text-deep-ocean-teal hover:bg-surface-tint transition-colors"
                      >
                        Agent Statements
                      </Link>
                      <Link
                        href="/agent/manual-booking"
                        onClick={() => setMenuOpen(false)}
                        className="block px-md py-sm font-body text-body-md text-deep-ocean-teal hover:bg-surface-tint transition-colors"
                      >
                        Manual Booking
                      </Link>
                    </>
                  )}
                  <div className="my-xs border-t border-ice-border" />
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-md py-sm font-body text-body-md text-crimson hover:bg-crimson-tint transition-colors"
                  >
                    Sign Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
            <Link
              href="/login"
              className="group inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-deep-slate hover:bg-gradient-to-r hover:from-[#FF5A36] hover:to-[#E64825] hover:text-white transition-all duration-200 shadow-sm"
            >
              <span className="font-body font-medium text-[14px]">Login / Register</span>
              <span
                className="material-symbols-outlined text-[16px] text-[#FF5A36] group-hover:text-white group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </motion.div>
        )}

        <motion.button
          type="button"
          whileTap={{ scale: 0.9 }}
          onClick={() => setMobileNavOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            {mobileNavOpen ? "close" : "menu"}
          </span>
        </motion.button>
      </div>
    </div>
  );

  if (isFloating) {
    return (
      <Container as="header" variant="editorial" className="relative z-30 pt-5">
        <nav
          aria-label="Primary navigation"
          className="bg-gradient-to-r from-[#012E42]/45 via-white/15 to-[#004668]/40 backdrop-blur-xl border border-white/30 shadow-[0_12px_36px_rgba(0,30,50,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] rounded-full px-4 py-1.5 flex items-center justify-between gap-md"
        >
          {navContent}
        </nav>
        <AnimatePresence>
          {mobileNavOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="lg:hidden mt-sm rounded-2xl bg-midnight-lagoon/85 backdrop-blur-xl border border-white/25 p-md flex flex-col gap-xs text-white shadow-ocean-lg"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 font-body font-medium text-[15px] transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-[#FF7A59]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    );
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-deep-ocean-teal via-[#003F5E] to-midnight-lagoon text-on-primary shadow-md no-print border-b border-white/10">
      <Container className="py-sm flex items-center justify-between gap-md">
        {navContent}
      </Container>
      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-midnight-lagoon border-t border-on-primary/15"
          >
            <Container className="py-md flex flex-col gap-xs">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 font-label text-label-lg text-on-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px] text-[#FF7A59]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
      {subBar}
    </header>
  );
}
