import type { Metadata } from "next";
import { StorefrontProvider } from "@/components/providers/StorefrontProvider";
import "../styles/tokens.css";
import "./globals.css";
import "../styles/surfaces.css";

export const metadata: Metadata = {
  title: "VacayyMode — Luxury Thailand Hotels & Holiday Packages",
  description:
    "Discover extraordinary stays, unforgettable Thailand holiday packages, real-time availability, and B2B travel agent distribution.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600;1,700&family=Dancing+Script:wght@600;700&family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-canvas text-on-surface font-body antialiased selection:bg-coral-tint selection:text-on-coral-tint">
        <StorefrontProvider>{children}</StorefrontProvider>
      </body>
    </html>
  );
}
