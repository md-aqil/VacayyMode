"use client";

import React, { useEffect } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StatePanel } from "@/components/ui";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("VacayyMode route error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex items-center justify-center">
        <StatePanel
          icon="cloud_off"
          eyebrow="Temporary Service Disruption"
          title="Unable to load live travel data right now."
          description="Our supplier connection or page renderer hit an unexpected snag. Your existing bookings and payments remain safe—please retry or reach our 24/7 Bangkok desk."
          tone="crimson"
          meta={[
            { label: "Error Code", value: error.digest || "VM-RUNTIME-500" },
            { label: "Concierge Line", value: "+66 0803002866" },
            { label: "Support Email", value: "info@vacayymode.com" },
          ]}
          primaryAction={{ label: "Try Again", onClick: () => reset(), icon: "refresh" }}
          secondaryAction={{ label: "Return to Home", href: "/", icon: "home" }}
        />
      </main>

      <Footer />
    </div>
  );
}
