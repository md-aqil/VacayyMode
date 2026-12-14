"use client";

import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button, StatePanel } from "@/components/ui";

export default function NotFoundPage() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const target = query.trim();
    router.push(target ? `/hotels/search?dest=${encodeURIComponent(target)}` : "/hotels/search");
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex items-center justify-center">
        <StatePanel
          icon="explore_off"
          eyebrow="Error 404 • Route Not Found"
          title="We couldn’t find that island or page."
          description="The stay, itinerary, or link you followed may have moved or expired. Search Thailand destinations below or jump back to our curated collections."
          tone="teal"
          primaryAction={{ label: "Back to Homepage", href: "/", icon: "home" }}
          secondaryAction={{ label: "Browse Hotels", href: "/hotels/search", icon: "hotel" }}
        >
          <form
            onSubmit={handleQuickSearch}
            className="mt-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-xs max-w-md mx-auto bg-canvas border border-ice-border rounded-full p-xs"
          >
            <span className="material-symbols-outlined text-deep-ocean-teal pl-sm hidden sm:inline" aria-hidden="true">
              location_on
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bangkok, Phuket, Krabi..."
              className="flex-1 bg-transparent border-0 px-sm py-xs font-body text-body-md text-deep-slate focus:ring-0"
              aria-label="Quick destination search"
            />
            <Button type="submit" variant="secondary" size="sm">
              Search
            </Button>
          </form>

          <div className="mt-md flex flex-wrap items-center justify-center gap-md text-body-sm font-label">
            <a href="/packages" className="text-deep-ocean-teal hover:underline">
              Holiday Packages
            </a>
            <span className="text-ice-border">•</span>
            <a href="/find-booking" className="text-deep-ocean-teal hover:underline">
              Find My Booking
            </a>
            <span className="text-ice-border">•</span>
            <a href="/contact-us" className="text-deep-ocean-teal hover:underline">
              Contact 24/7 Concierge
            </a>
          </div>
        </StatePanel>
      </main>

      <Footer />
    </div>
  );
}
