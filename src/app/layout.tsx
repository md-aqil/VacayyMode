import type { Metadata } from "next";
import { Cormorant_Garamond, Dancing_Script, Inter, Poppins } from "next/font/google";
import { StorefrontProvider } from "@/components/providers/StorefrontProvider";
import "../styles/tokens.css";
import "./globals.css";
import "../styles/surfaces.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-script",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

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
    <html
      lang="en"
      className={`${cormorant.variable} ${dancingScript.variable} ${poppins.variable} ${inter.variable}`}
    >
      <head>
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
