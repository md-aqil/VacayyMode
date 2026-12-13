"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { DEFAULT_USER, INITIAL_BOOKINGS } from "@/lib/mock-data";
import { formatMoney } from "@/lib/currency";
import type { BookingRecord, CurrencyCode, MockUser, QuoteItem } from "@/types/storefront";

export interface ActiveCheckoutDraft {
  type: "HOTEL" | "PACKAGE";
  title: string;
  subtitle: string;
  dates: string;
  checkIn: string;
  checkOut: string;
  guestsSummary: string;
  cancellationNote: string;
  baseFareThb: number;
  taxesThb: number;
  image: string;
}

interface StorefrontContextValue {
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  formatPrice: (amountThb: number, opts?: { compactSymbol?: boolean; decimals?: boolean }) => string;
  user: MockUser | null;
  loginAs: (role: "B2C_CUSTOMER" | "B2B_AGENT", email?: string, name?: string) => void;
  logout: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  quoteItems: QuoteItem[];
  addQuoteItem: (item: QuoteItem) => void;
  clearQuotes: () => void;
  bookings: BookingRecord[];
  addBooking: (booking: BookingRecord) => void;
  cancelBooking: (ref: string) => void;
  checkoutDraft: ActiveCheckoutDraft;
  setCheckoutDraft: (draft: ActiveCheckoutDraft) => void;
  quoteDrawerOpen: boolean;
  setQuoteDrawerOpen: (open: boolean) => void;
}

const DEFAULT_CHECKOUT_DRAFT: ActiveCheckoutDraft = {
  type: "HOTEL",
  title: "Avani+ Riverside Bangkok",
  subtitle: "Deluxe River View King • Bed & Breakfast (BB)",
  dates: "14 Jan – 19 Jan 2026 (5 Nights)",
  checkIn: "14 Jan 2026 (15:00)",
  checkOut: "19 Jan 2026 (12:00)",
  guestsSummary: "1 Room, 2 Adults",
  cancellationNote: "Free Cancellation before 12 Jan",
  baseFareThb: 21500,
  taxesThb: 2750,
  image: "/images/hotel-suite.jpg",
};

const INITIAL_QUOTES: QuoteItem[] = [
  {
    id: "avani-deluxe-bb",
    hotelCode: "AVANI-BKK-002",
    hotelName: "Avani+ Riverside Bangkok",
    roomName: "Deluxe River View King (BB)",
    nights: 5,
    refundable: true,
    priceThb: 24250,
  },
  {
    id: "avani-junior-hb",
    hotelCode: "AVANI-BKK-002",
    hotelName: "Avani+ Riverside Bangkok",
    roomName: "Junior River View Suite (HB)",
    nights: 5,
    refundable: true,
    priceThb: 38900,
  },
];

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

export function StorefrontProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>("THB");
  const [user, setUser] = useState<MockUser | null>(null);
  const [favorites, setFavorites] = useState<string[]>(["CENTARA-PTY-004", "MO-BKK-001"]);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(INITIAL_QUOTES);
  const [bookings, setBookings] = useState<BookingRecord[]>(INITIAL_BOOKINGS);
  const [checkoutDraft, setCheckoutDraftState] = useState<ActiveCheckoutDraft>(DEFAULT_CHECKOUT_DRAFT);
  const [quoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCurr = localStorage.getItem("vm_currency") as CurrencyCode | null;
      if (savedCurr) setCurrencyState(savedCurr);
      const savedUser = localStorage.getItem("vm_user");
      if (savedUser) setUser(JSON.parse(savedUser));
      const savedDraft = localStorage.getItem("vm_checkout_draft");
      if (savedDraft) setCheckoutDraftState(JSON.parse(savedDraft));
    } catch {
      // ignore storage errors in restricted contexts
    }
  }, []);

  const setCurrency = (code: CurrencyCode) => {
    setCurrencyState(code);
    try {
      localStorage.setItem("vm_currency", code);
    } catch {}
  };

  const loginAs = (role: "B2C_CUSTOMER" | "B2B_AGENT", email?: string, name?: string) => {
    const nextUser: MockUser = {
      ...DEFAULT_USER,
      role,
      email: email || DEFAULT_USER.email,
      name: name || (role === "B2B_AGENT" ? "Thanawat Srisai" : "Priya Srisai"),
      agencyName: role === "B2B_AGENT" ? "Siam Horizon Travels Co., Ltd." : undefined,
      tatLicense: role === "B2B_AGENT" ? "TAT License #11/09482" : undefined,
    };
    setUser(nextUser);
    try {
      localStorage.setItem("vm_user", JSON.stringify(nextUser));
    } catch {}
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem("vm_user");
    } catch {}
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const addQuoteItem = (item: QuoteItem) => {
    setQuoteItems((prev) => [...prev, { ...item, id: `${item.id}-${Date.now()}` }]);
    setQuoteDrawerOpen(true);
  };

  const clearQuotes = () => setQuoteItems([]);

  const addBooking = (booking: BookingRecord) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const cancelBooking = (ref: string) => {
    setBookings((prev) => prev.map((b) => (b.ref === ref ? { ...b, status: "Cancelled" } : b)));
  };

  const setCheckoutDraft = (draft: ActiveCheckoutDraft) => {
    setCheckoutDraftState(draft);
    try {
      localStorage.setItem("vm_checkout_draft", JSON.stringify(draft));
    } catch {}
  };

  const formatPrice = (amountThb: number, opts?: { compactSymbol?: boolean; decimals?: boolean }) =>
    formatMoney(amountThb, currency, opts);

  return (
    <MotionConfig reducedMotion="user">
      <StorefrontContext.Provider
        value={{
          currency,
          setCurrency,
          formatPrice,
          user,
          loginAs,
          logout,
          favorites,
          toggleFavorite,
          quoteItems,
          addQuoteItem,
          clearQuotes,
          bookings,
          addBooking,
          cancelBooking,
          checkoutDraft,
          setCheckoutDraft,
          quoteDrawerOpen,
          setQuoteDrawerOpen,
        }}
      >
        {children}
      </StorefrontContext.Provider>
    </MotionConfig>
  );
}

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    throw new Error("useStorefront must be used within StorefrontProvider");
  }
  return ctx;
}
