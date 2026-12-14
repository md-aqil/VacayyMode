"use client";

import React from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StatePanel } from "@/components/ui";

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas">
      <Header />

      <main className="flex-1 w-full editorial-container mx-auto py-2xl flex items-center justify-center">
        <StatePanel
          icon="engineering"
          eyebrow="Scheduled Platform Upgrade • Inventory Sync"
          title="Refreshing live Thailand hotel allotments."
          description="VacayyMode is completing a planned Hotelbeds rate cache and currency synchronization window. Online booking will resume shortly—already confirmed trips can still be retrieved anytime."
          tone="amber"
          meta={[
            { label: "Estimated Window", value: "~15 Minutes" },
            { label: "Urgent Concierge", value: "+66 0803002866" },
            { label: "Booking Support", value: "info@vacayymode.com" },
          ]}
          primaryAction={{ label: "Check Existing Booking", href: "/find-booking", icon: "confirmation_number" }}
          secondaryAction={{ label: "Contact WhatsApp Desk", href: "/contact-us", icon: "support_agent" }}
        />
      </main>

      <Footer />
    </div>
  );
}
